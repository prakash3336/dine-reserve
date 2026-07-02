package com.example.demo.controller;

import com.example.demo.dto.ReservationDTO;
import com.example.demo.model.ReservationStatus;
import com.example.demo.model.User;
import com.example.demo.service.ReservationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reservations")
@PreAuthorize("isAuthenticated()") // Base security
public class ReservationController {

    @Autowired
    private ReservationService reservationService;

    // Create reservation
    @PostMapping
    @PreAuthorize("hasRole('CUSTOMER')")
    public ReservationDTO createReservation(@RequestBody ReservationDTO dto) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        User customer = reservationService.getUserService().findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return reservationService.createReservation(dto, customer);
    }

    // Get all reservations for a customer (no param, use current user)
    @GetMapping("/customer")
    @PreAuthorize("hasRole('CUSTOMER')")
    public List<ReservationDTO> getCustomerReservations() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        User customer = reservationService.getUserService().findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return reservationService.getCustomerReservations(customer.getId());
    }

    // Get all reservations for an owner by restaurantId (check ownership)
    @GetMapping("/owner")
    // @PreAuthorize("hasRole('OWNER')")
    public List<ReservationDTO> getOwnerReservations(@RequestParam Long restaurantId) {
        // Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        // String email = authentication.getName();
        // System.out.println("Authenticated owner email: " + email);
        // User owner = reservationService.getUserService().findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return reservationService.getOwnerReservations(restaurantId);
    }

    // Get reservation by ID
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'OWNER', 'ADMIN')")
    public ReservationDTO getById(@PathVariable Long id) {
        return reservationService.getById(id);
    }

    // Get all reservations
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')") // Restricted to admin
    public List<ReservationDTO> getAll() {
        return reservationService.getAllReservations();
    }

    // Update reservation status via /confirm, /reject, /cancel (owner only, check ownership)
    @PutMapping("/{id}/confirm")
    // @PreAuthorize("hasRole('OWNER')")
    public ReservationDTO confirmReservation(@PathVariable Long id) {
        return reservationService.updateStatus(id, ReservationStatus.CONFIRMED, getCurrentUser());
    }

    @PutMapping("/{id}/reject")
    @PreAuthorize("hasRole('OWNER')")
    public ReservationDTO rejectReservation(@PathVariable Long id) {
        return reservationService.updateStatus(id, ReservationStatus.REJECTED, getCurrentUser());
    }

    @PutMapping("/{id}/cancel")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'OWNER')") // Customer or owner
    public ReservationDTO cancelReservation(@PathVariable Long id) {
        return reservationService.updateStatus(id, ReservationStatus.CANCELLED, getCurrentUser());
    }

    // General status update using request body
    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('OWNER')")
    public ReservationDTO updateReservationStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        String status = body.get("status").toUpperCase();
        return reservationService.updateStatus(id, ReservationStatus.valueOf(status), getCurrentUser());
    }

    // Update full reservation info
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')") // Admin only
    public ReservationDTO update(@PathVariable Long id, @RequestBody ReservationDTO dto) {
        return reservationService.updateReservation(id, dto);
    }

    // Delete reservation
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')") // Admin only
    public void delete(@PathVariable Long id) {
        reservationService.deleteReservation(id);
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return reservationService.getUserService().findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }
}