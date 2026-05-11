package com.bank.repository;

import com.bank.entity.Notification;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends MongoRepository<Notification, String> {
    List<Notification> findByUsernameOrderByTimestampDesc(String username);
    long countByUsernameAndReadFalse(String username);
}
