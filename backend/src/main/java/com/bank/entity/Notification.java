package com.bank.entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Document(collection = "notifications")
public class Notification {
    @Id
    private String id;
    
    private String username; // Associate notification with a user by username
    private String title;
    private String message;
    private boolean read = false;
    private LocalDateTime timestamp = LocalDateTime.now();
}
