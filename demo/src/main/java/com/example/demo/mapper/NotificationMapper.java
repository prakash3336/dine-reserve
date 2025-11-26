package com.example.demo.mapper;

import com.example.demo.dto.NotificationDTO;
import com.example.demo.model.Notification;
import com.example.demo.model.User;

public class NotificationMapper {

    public static NotificationDTO toDTO(Notification notification) {
        NotificationDTO dto = new NotificationDTO();
        dto.setId(notification.getId());
        dto.setMessage(notification.getMessage());
        dto.setRead(notification.isRead());
        dto.setTimestamp(notification.getCreatedAt());
        dto.setUserId(notification.getUser().getId());
        return dto;
    }

    public static Notification toEntity(NotificationDTO dto, User user) {
        Notification notification = new Notification();
        notification.setId(dto.getId());
        notification.setMessage(dto.getMessage());
        notification.setRead(dto.isRead());
        notification.setCreatedAt(dto.getTimestamp());
        notification.setUser(user);
        return notification;
    }
}