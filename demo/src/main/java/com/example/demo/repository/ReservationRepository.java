package com.example.demo.repository;

import com.example.demo.model.Reservation;
import com.example.demo.model.ReservationStatus;
import com.example.demo.model.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {

    List<Reservation> findByCustomerId(Long customerId);

    List<Reservation> findByRestaurantId(Long restaurantId);

    long countByRestaurantAndReservationDateAndReservationTimeAndStatus(Restaurant restaurant, LocalDate reservationDate, LocalTime reservationTime, ReservationStatus status);
}