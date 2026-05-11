package com.bank.service;

import com.bank.dto.DepositWithdrawRequest;
import com.bank.dto.TransferRequest;
import com.bank.entity.*;
import com.bank.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.time.LocalDateTime;

@Service
public class AccountService {

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private AuditLogRepository auditLogRepository;

    public Account createAccount(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Account account = new Account();
        account.setCustomer(customer);
        // Generate a random 10-digit account number
        account.setAccountNumber(String.valueOf((long)(Math.random() * 10000000000L)));
        account.setBalance(BigDecimal.ZERO);
        account.setStatus(AccountStatus.ACTIVE);

        Account savedAccount = accountRepository.save(account);

        // Record Audit Log
        AuditLog log = new AuditLog();
        log.setAction("ACCOUNT_CREATION");
        log.setPerformedBy(username);
        log.setDetails("Created new account: " + savedAccount.getAccountNumber());
        auditLogRepository.save(log);

        // Send Notification
        Notification notif = new Notification();
        notif.setUsername(username);
        notif.setTitle("Account Created");
        notif.setMessage("Your account " + savedAccount.getAccountNumber() + " has been successfully created and is ready to use.");
        notificationRepository.save(notif);

        return savedAccount;
    }

    public List<Account> getAccountsByUsername(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        return accountRepository.findByCustomerId(customer.getId());
    }

    public Account deposit(DepositWithdrawRequest request) {
        Account account = accountRepository.findByAccountNumber(request.getAccountNumber())
                .orElseThrow(() -> new RuntimeException("Account not found"));

        if (account.getStatus() != AccountStatus.ACTIVE) {
            throw new RuntimeException("Account is not active");
        }

        account.setBalance(account.getBalance().add(request.getAmount()));
        account = accountRepository.save(account);

        Transaction transaction = new Transaction();
        transaction.setAccount(account);
        transaction.setAmount(request.getAmount());
        transaction.setType(TransactionType.DEPOSIT);
        transaction.setDescription(request.getDescription() != null && !request.getDescription().isEmpty() ? request.getDescription() : "Cash Deposit");
        transactionRepository.save(transaction);

        String username = account.getCustomer().getUser().getUsername();

        // Record Audit Log
        AuditLog log = new AuditLog();
        log.setAction("DEPOSIT");
        log.setPerformedBy(username);
        log.setDetails("Deposited $" + request.getAmount() + " to account " + account.getAccountNumber());
        auditLogRepository.save(log);

        // Send Notification
        Notification notif = new Notification();
        notif.setUsername(username);
        notif.setTitle("Deposit Successful");
        notif.setMessage("Your account " + account.getAccountNumber() + " has been credited with $" + request.getAmount() + ".");
        notificationRepository.save(notif);

        return account;
    }

    public Account withdraw(DepositWithdrawRequest request) {
        Account account = accountRepository.findByAccountNumber(request.getAccountNumber())
                .orElseThrow(() -> new RuntimeException("Account not found"));

        if (account.getStatus() != AccountStatus.ACTIVE) {
            throw new RuntimeException("Account is not active");
        }

        if (account.getBalance().compareTo(request.getAmount()) < 0) {
            throw new RuntimeException("Insufficient balance");
        }

        account.setBalance(account.getBalance().subtract(request.getAmount()));
        account = accountRepository.save(account);

        Transaction transaction = new Transaction();
        transaction.setAccount(account);
        transaction.setAmount(request.getAmount());
        transaction.setType(TransactionType.WITHDRAWAL);
        transaction.setDescription(request.getDescription() != null && !request.getDescription().isEmpty() ? request.getDescription() : "Cash Withdrawal");
        transactionRepository.save(transaction);

        String username = account.getCustomer().getUser().getUsername();

        // Record Audit Log
        AuditLog log = new AuditLog();
        log.setAction("WITHDRAWAL");
        log.setPerformedBy(username);
        log.setDetails("Withdrew $" + request.getAmount() + " from account " + account.getAccountNumber());
        auditLogRepository.save(log);

        // Send Notification
        Notification notif = new Notification();
        notif.setUsername(username);
        notif.setTitle("Withdrawal Successful");
        notif.setMessage("Your account " + account.getAccountNumber() + " has been debited with $" + request.getAmount() + ".");
        notificationRepository.save(notif);

        return account;
    }

    public void transfer(TransferRequest request) {
        if (request.getFromAccountNumber().equals(request.getToAccountNumber())) {
            throw new RuntimeException("Cannot transfer to the same account");
        }

        Account fromAccount = accountRepository.findByAccountNumber(request.getFromAccountNumber())
                .orElseThrow(() -> new RuntimeException("Source account not found"));

        Account toAccount = accountRepository.findByAccountNumber(request.getToAccountNumber())
                .orElseThrow(() -> new RuntimeException("Destination account not found"));

        if (fromAccount.getStatus() != AccountStatus.ACTIVE || toAccount.getStatus() != AccountStatus.ACTIVE) {
            throw new RuntimeException("One or both accounts are not active");
        }

        if (fromAccount.getBalance().compareTo(request.getAmount()) < 0) {
            throw new RuntimeException("Insufficient balance");
        }

        fromAccount.setBalance(fromAccount.getBalance().subtract(request.getAmount()));
        toAccount.setBalance(toAccount.getBalance().add(request.getAmount()));

        accountRepository.save(fromAccount);
        accountRepository.save(toAccount);

        Transaction outTransaction = new Transaction();
        outTransaction.setAccount(fromAccount);
        outTransaction.setAmount(request.getAmount());
        outTransaction.setType(TransactionType.TRANSFER);
        outTransaction.setDescription(request.getDescription() != null && !request.getDescription().isEmpty() ? request.getDescription() : "Transfer to " + toAccount.getAccountNumber());
        outTransaction.setRelatedAccountNumber(toAccount.getAccountNumber());
        transactionRepository.save(outTransaction);

        Transaction inTransaction = new Transaction();
        inTransaction.setAccount(toAccount);
        inTransaction.setAmount(request.getAmount());
        inTransaction.setType(TransactionType.TRANSFER);
        inTransaction.setDescription(request.getDescription() != null && !request.getDescription().isEmpty() ? request.getDescription() : "Transfer from " + fromAccount.getAccountNumber());
        inTransaction.setRelatedAccountNumber(fromAccount.getAccountNumber());
        transactionRepository.save(inTransaction);

        String fromUsername = fromAccount.getCustomer().getUser().getUsername();
        String toUsername = toAccount.getCustomer().getUser().getUsername();

        // Audit Logs
        AuditLog outLog = new AuditLog();
        outLog.setAction("TRANSFER_OUT");
        outLog.setPerformedBy(fromUsername);
        outLog.setDetails("Transferred $" + request.getAmount() + " to " + toAccount.getAccountNumber());
        auditLogRepository.save(outLog);

        AuditLog inLog = new AuditLog();
        inLog.setAction("TRANSFER_IN");
        inLog.setPerformedBy(toUsername);
        inLog.setDetails("Received $" + request.getAmount() + " from " + fromAccount.getAccountNumber());
        auditLogRepository.save(inLog);

        // Notifications
        Notification outNotif = new Notification();
        outNotif.setUsername(fromUsername);
        outNotif.setTitle("Money Sent");
        outNotif.setMessage("Successfully transferred $" + request.getAmount() + " to " + toAccount.getAccountNumber() + ".");
        notificationRepository.save(outNotif);

        Notification inNotif = new Notification();
        inNotif.setUsername(toUsername);
        inNotif.setTitle("Money Received");
        inNotif.setMessage("You received $" + request.getAmount() + " from " + fromAccount.getAccountNumber() + ".");
        notificationRepository.save(inNotif);
    }
}
