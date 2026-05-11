package com.bank.entity;

import lombok.Data;
import lombok.ToString;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Document(collection = "transactions")
@ToString(exclude = {"account"})
public class Transaction {
    @Id
    private String id;

    @DBRef
    private Account account;

    private TransactionType type;

    private BigDecimal amount;

    private LocalDateTime timestamp = LocalDateTime.now();

    private String description;
    
    // For transfer transactions
    private String relatedAccountNumber;
}
