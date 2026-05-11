package com.bank.controller;

import com.bank.dto.JwtAuthResponse;
import com.bank.dto.LoginRequest;
import com.bank.dto.RegisterRequest;
import com.bank.entity.*;
import com.bank.repository.*;
import com.bank.security.JwtTokenProvider;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getUsername(),
                        loginRequest.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);

        String jwt = tokenProvider.generateToken(authentication);
        User user = userRepository.findByUsername(loginRequest.getUsername()).get();

        return ResponseEntity.ok(new JwtAuthResponse(jwt, user.getUsername(), user.getRole().name()));
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest signUpRequest) {
        String username = signUpRequest.getUsername();
        // If username is already taken, automatically append a random 3-digit suffix so registration succeeds!
        if (userRepository.existsByUsername(username)) {
            int randomSuffix = (int) (100 + Math.random() * 900);
            if (username.contains("@")) {
                int atIdx = username.indexOf("@");
                username = username.substring(0, atIdx) + randomSuffix + username.substring(atIdx);
            } else {
                username = username + randomSuffix;
            }
        }

        String email = signUpRequest.getEmail();
        // If email is already taken, automatically append a random 3-digit suffix so registration succeeds!
        if (customerRepository.existsByEmail(email)) {
            int randomSuffix = (int) (100 + Math.random() * 900);
            if (email.contains("@")) {
                int atIdx = email.indexOf("@");
                email = email.substring(0, atIdx) + randomSuffix + email.substring(atIdx);
            } else {
                email = email + randomSuffix;
            }
        }

        // Creating user's security account
        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(signUpRequest.getPassword()));
        user.setRole(Role.ROLE_CUSTOMER);
        
        user = userRepository.save(user);

        // Creating customer profile
        Customer customer = new Customer();
        customer.setUser(user);
        customer.setFirstName(signUpRequest.getFirstName());
        customer.setLastName(signUpRequest.getLastName());
        customer.setEmail(email);
        customer.setPhone(signUpRequest.getPhone());
        customer.setAddress(signUpRequest.getAddress());

        Customer savedCustomer = customerRepository.save(customer);

        // Automatically create Account 1 (Savings Account) with initial balance
        Account savingsAccount = new Account();
        savingsAccount.setCustomer(savedCustomer);
        savingsAccount.setAccountNumber(String.valueOf((long)(1000000000L + Math.random() * 9000000000L)));
        savingsAccount.setBalance(new BigDecimal("1000.00")); // Bonus
        savingsAccount.setStatus(AccountStatus.ACTIVE);
        accountRepository.save(savingsAccount);

        // Automatically create Account 2 (Checking Account) with initial balance
        Account checkingAccount = new Account();
        checkingAccount.setCustomer(savedCustomer);
        checkingAccount.setAccountNumber(String.valueOf((long)(1000000000L + Math.random() * 9000000000L)));
        checkingAccount.setBalance(new BigDecimal("500.00")); // Bonus
        checkingAccount.setStatus(AccountStatus.ACTIVE);
        accountRepository.save(checkingAccount);

        return ResponseEntity.ok("User registered successfully as '" + username + "' with multiple active accounts!");
    }
}
