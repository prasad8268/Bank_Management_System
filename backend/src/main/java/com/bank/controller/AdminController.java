package com.bank.controller;

import com.bank.entity.Account;
import com.bank.entity.AccountStatus;
import com.bank.entity.Customer;
import com.bank.repository.AccountRepository;
import com.bank.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private AccountRepository accountRepository;

    @GetMapping("/customers")
    public ResponseEntity<List<Customer>> getAllCustomers() {
        return ResponseEntity.ok(customerRepository.findAll());
    }

    @PostMapping("/accounts/{accountId}/freeze")
    public ResponseEntity<?> freezeAccount(@PathVariable String accountId) {
        Account account = accountRepository.findById(accountId).orElse(null);
        if (account == null) {
            return ResponseEntity.badRequest().body("Account not found");
        }
        
        account.setStatus(AccountStatus.FROZEN);
        accountRepository.save(account);
        return ResponseEntity.ok("Account frozen successfully");
    }

    @PostMapping("/accounts/{accountId}/unfreeze")
    public ResponseEntity<?> unfreezeAccount(@PathVariable String accountId) {
        Account account = accountRepository.findById(accountId).orElse(null);
        if (account == null) {
            return ResponseEntity.badRequest().body("Account not found");
        }
        
        account.setStatus(AccountStatus.ACTIVE);
        accountRepository.save(account);
        return ResponseEntity.ok("Account unfrozen successfully");
    }
}
