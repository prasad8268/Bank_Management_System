package com.bank;

import com.bank.entity.*;
import com.bank.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@Bean
	public CommandLineRunner seedDatabase(UserRepository userRepository, 
										CustomerRepository customerRepository, 
										AccountRepository accountRepository, 
										PasswordEncoder passwordEncoder) {
		return args -> {
			if (userRepository.count() == 0) {
				// Seed Admin
				User admin = new User();
				admin.setUsername("admin");
				admin.setPassword(passwordEncoder.encode("admin123"));
				admin.setRole(Role.ROLE_ADMIN);
				userRepository.save(admin);

				// Seed Customer 1
				User user1 = new User();
				user1.setUsername("johndoe");
				user1.setPassword(passwordEncoder.encode("password123"));
				user1.setRole(Role.ROLE_CUSTOMER);
				user1 = userRepository.save(user1);

				Customer customer1 = new Customer();
				customer1.setUser(user1);
				customer1.setFirstName("John");
				customer1.setLastName("Doe");
				customer1.setEmail("john.doe@example.com");
				customer1.setPhone("555-0100");
				customer1.setAddress("123 Main St, Springfield");
				customer1 = customerRepository.save(customer1);

				Account account1 = new Account();
				account1.setCustomer(customer1);
				account1.setAccountNumber("1000000001");
				account1.setBalance(new BigDecimal("5000.00"));
				account1.setStatus(AccountStatus.ACTIVE);
				accountRepository.save(account1);

				// Seed Customer 2
				User user2 = new User();
				user2.setUsername("janedoe");
				user2.setPassword(passwordEncoder.encode("password123"));
				user2.setRole(Role.ROLE_CUSTOMER);
				user2 = userRepository.save(user2);

				Customer customer2 = new Customer();
				customer2.setUser(user2);
				customer2.setFirstName("Jane");
				customer2.setLastName("Doe");
				customer2.setEmail("jane.doe@example.com");
				customer2.setPhone("555-0200");
				customer2.setAddress("456 Elm St, Springfield");
				customer2 = customerRepository.save(customer2);

				Account account2 = new Account();
				account2.setCustomer(customer2);
				account2.setAccountNumber("1000000002");
				account2.setBalance(new BigDecimal("2500.50"));
				account2.setStatus(AccountStatus.ACTIVE);
				accountRepository.save(account2);

				System.out.println("Seeded original 1 Admin and 2 Customers (johndoe, janedoe).");
			}
		};
	}
}
