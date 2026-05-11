package com.bank.service;

import com.bank.entity.Notification;
import com.bank.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    public List<Notification> getNotificationsForUser(String username) {
        return notificationRepository.findByUsernameOrderByTimestampDesc(username);
    }

    public long getUnreadCountForUser(String username) {
        return notificationRepository.countByUsernameAndReadFalse(username);
    }

    public Notification markAsRead(String id) {
        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
        notification.setRead(true);
        return notificationRepository.save(notification);
    }

    public void markAllAsRead(String username) {
        List<Notification> notifications = notificationRepository.findByUsernameOrderByTimestampDesc(username);
        for (Notification n : notifications) {
            n.setRead(true);
            notificationRepository.save(n);
        }
    }

    public void deleteNotification(String id) {
        notificationRepository.deleteById(id);
    }
}
