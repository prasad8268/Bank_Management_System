package com.bank.service;

import com.bank.entity.*;
import com.bank.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.format.TextStyle;
import java.util.*;

@Service
public class AnalyticsService {

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    public List<Map<String, Object>> getCashFlowAnalytics(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        List<Account> accounts = accountRepository.findByCustomerId(customer.getId());

        Map<String, BigDecimal> incomeByMonth = new LinkedHashMap<>();
        Map<String, BigDecimal> expensesByMonth = new LinkedHashMap<>();

        String[] months = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"};
        
        List<String> lastMonths = new ArrayList<>();
        Calendar cal = Calendar.getInstance();
        for (int i = 5; i >= 0; i--) {
            cal.setTime(new Date());
            cal.add(Calendar.MONTH, -i);
            String monthName = months[cal.get(Calendar.MONTH)];
            lastMonths.add(monthName);
            incomeByMonth.put(monthName, BigDecimal.ZERO);
            expensesByMonth.put(monthName, BigDecimal.ZERO);
        }

        for (Account account : accounts) {
            List<Transaction> transactions = transactionRepository.findByAccountIdOrderByTimestampDesc(account.getId());
            for (Transaction tx : transactions) {
                if (tx.getTimestamp() == null) continue;
                String monthName = tx.getTimestamp().getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
                
                if (incomeByMonth.containsKey(monthName)) {
                    if (tx.getType() == TransactionType.DEPOSIT) {
                        incomeByMonth.put(monthName, incomeByMonth.get(monthName).add(tx.getAmount()));
                    } else if (tx.getType() == TransactionType.WITHDRAWAL) {
                        expensesByMonth.put(monthName, expensesByMonth.get(monthName).add(tx.getAmount()));
                    } else if (tx.getType() == TransactionType.TRANSFER) {
                        if (tx.getDescription() != null && tx.getDescription().toLowerCase().contains("out")) {
                            expensesByMonth.put(monthName, expensesByMonth.get(monthName).add(tx.getAmount()));
                        } else if (tx.getDescription() != null && tx.getDescription().toLowerCase().contains("in")) {
                            incomeByMonth.put(monthName, incomeByMonth.get(monthName).add(tx.getAmount()));
                        } else {
                            expensesByMonth.put(monthName, expensesByMonth.get(monthName).add(tx.getAmount()));
                        }
                    }
                }
            }
        }

        List<Map<String, Object>> result = new ArrayList<>();
        for (String m : lastMonths) {
            Map<String, Object> data = new HashMap<>();
            data.put("name", m);
            data.put("income", incomeByMonth.get(m));
            data.put("expenses", expensesByMonth.get(m));
            result.add(data);
        }

        return result;
    }
}
