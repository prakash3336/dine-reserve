package com.example.demo.controller;

import com.example.demo.dto.NotificationDTO;
import com.example.demo.model.User;
import com.example.demo.service.NotificationService;
import com.example.demo.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private UserService userService;

    @GetMapping("/user/{id}")
    @PreAuthorize("isAuthenticated()") // Added security
    public ResponseEntity<List<NotificationDTO>> getNotificationsByUser(@PathVariable Long id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        User currentUser = userService.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        if (!currentUser.getId().equals(id) && !"ADMIN".equals(currentUser.getRole())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        List<NotificationDTO> notifications = notificationService.getNotificationsByUserId(id);
        return ResponseEntity.ok(notifications);
    }

    @PutMapping("/{id}/read")
    @PreAuthorize("isAuthenticated()") // Added security
    public ResponseEntity<NotificationDTO> markNotificationAsRead(@PathVariable Long id) {
        // Assuming service handles ownership check
        NotificationDTO updated = notificationService.markAsRead(id);
        return ResponseEntity.ok(updated);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')") 
    public ResponseEntity<NotificationDTO> createNotification(@RequestBody NotificationDTO notificationDTO) {
        NotificationDTO savedNotification = notificationService.createNotification(notificationDTO);
        return new ResponseEntity<>(savedNotification, HttpStatus.CREATED);
    }
}