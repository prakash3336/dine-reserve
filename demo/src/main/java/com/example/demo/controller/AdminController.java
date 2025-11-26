package com.example.demo.controller;

import com.example.demo.dto.KpiDTO;
import com.example.demo.service.ReservationService;
import com.example.demo.service.RestaurantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')") 
public class AdminController {

    @Autowired
    private ReservationService reservationService;

    @Autowired
    private RestaurantService restaurantService;

    @GetMapping("/kpis")
    public ResponseEntity<KpiDTO> getKpis() {
        try {
            KpiDTO kpi = new KpiDTO();
            kpi.setTotalReservations(reservationService.getAllReservations().size());
            kpi.setTotalRestaurants(restaurantService.getAllRestaurants().size());
            long pendingReservations = reservationService.getAllReservations().stream()
                    .filter(dto -> "PENDING".equals(dto.getStatus()))
                    .count();
            long confirmedReservations = reservationService.getAllReservations().stream()
                    .filter(dto -> "CONFIRMED".equals(dto.getStatus()))
                    .count();
            kpi.setPendingReservations((int) pendingReservations);
            kpi.setConfirmedReservations((int) confirmedReservations);
            return ResponseEntity.ok(kpi);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new KpiDTO());
        }
    }
}