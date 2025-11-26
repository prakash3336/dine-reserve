package com.example.demo.mapper;

import com.example.demo.dto.ReservationDTO;
import com.example.demo.model.Reservation;
import com.example.demo.model.ReservationStatus;
import com.example.demo.model.Restaurant;
import com.example.demo.model.User;

import java.time.LocalDate;
import java.time.LocalTime;

public class ReservationMapper {

    public static Reservation toEntity(ReservationDTO dto, Restaurant restaurant, User customer) {
        Reservation reservation = new Reservation();
        reservation.setId(dto.getId());
        reservation.setCustomer(customer);
        reservation.setReservationDate(LocalDate.parse(dto.getReservationDate()));
        reservation.setReservationTime(LocalTime.parse(dto.getReservationTime()));
        reservation.setPartySize(dto.getPartySize());
        reservation.setStatus(ReservationStatus.valueOf(dto.getStatus()));
        reservation.setRestaurant(restaurant);
        return reservation;
    }

    public static ReservationDTO toDTO(Reservation reservation) {
        ReservationDTO dto = new ReservationDTO();
        dto.setId(reservation.getId());
        dto.setCustomerName(reservation.getCustomer().getName());
        dto.setReservationDate(reservation.getReservationDate().toString());
        dto.setReservationTime(reservation.getReservationTime().toString());
        dto.setPartySize(reservation.getPartySize());
        dto.setStatus(reservation.getStatus().toString());
        dto.setRestaurantId(reservation.getRestaurant().getId());
        return dto;
    }
}