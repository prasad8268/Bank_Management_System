package com.bank.entity;

import lombok.Data;
import lombok.ToString;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Document(collection = "accounts")
@ToString(exclude = {"customer"})
public class Account {
    @Id
    private String id;

    @DBRef
    private Customer customer;

    @Indexed(unique = true)
    private String accountNumber;

    private BigDecimal balance = BigDecimal.ZERO;

    private AccountStatus status = AccountStatus.ACTIVE;

    private LocalDateTime createdAt = LocalDateTime.now();
}
