package com.bank.controller;

import com.bank.entity.Customer;
import com.bank.entity.User;
import com.bank.repository.CustomerRepository;
import com.bank.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(Authentication authentication) {
        String username = authentication.getName();
        User user = userRepository.findByUsername(username).orElse(null);
        
        if (user == null) {
            return ResponseEntity.badRequest().body("User not found");
        }

        if (user.getRole().name().equals("ROLE_CUSTOMER")) {
            Customer customer = customerRepository.findByUserId(user.getId()).orElse(null);
            return ResponseEntity.ok(customer);
        }

        return ResponseEntity.ok(user);
    }
}
