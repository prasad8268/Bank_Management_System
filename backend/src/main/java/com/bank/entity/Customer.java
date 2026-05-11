package com.bank.entity;

import lombok.Data;
import lombok.ToString;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;
import com.fasterxml.jackson.annotation.JsonProperty;

@Data
@Document(collection = "customers")
@ToString(exclude = {"user"})
public class Customer {
    @Id
    private String id;

    @DBRef
    private User user;

    private String firstName;
    private String lastName;

    @Indexed(unique = true)
    private String email;

    private String phone;
    private String address;

    @JsonProperty("role")
    public String getRole() {
        return user != null && user.getRole() != null ? user.getRole().name() : "ROLE_CUSTOMER";
    }

    @JsonProperty("username")
    public String getUsername() {
        return user != null ? user.getUsername() : null;
    }
}
