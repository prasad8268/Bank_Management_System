package com.bank.entity;

import lombok.Data;
import lombok.ToString;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "beneficiaries")
@ToString(exclude = {"customer"})
public class Beneficiary {
    @Id
    private String id;

    @DBRef
    private Customer customer;

    private String beneficiaryAccountNumber;

    private String beneficiaryName;
}
