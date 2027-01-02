package com.taskflow.notification_service.service;

import com.taskflow.notification_service.model.Notification;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class NotificationService {

    private final List<Notification> notifications = new ArrayList<>();

    public List<Notification> getAllNotifications() {
        return notifications;
    }

    public Notification getNotificationById(Long id) {
        return notifications.stream()
                .filter(notification -> notification.getId().equals(id))
                .findFirst()
                .orElse(null);
    }

    public Notification createNotification(Notification notification) {
        Long id = (long) (notifications.size() + 1);

        notification.setId(id);
        notifications.add(notification);

        return notification;
    }
}