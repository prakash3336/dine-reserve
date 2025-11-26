package com.example.demo.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class KpiDTO {
    private int totalReservations;
    private int totalRestaurants;
    private int pendingReservations;
    private int confirmedReservations;
}