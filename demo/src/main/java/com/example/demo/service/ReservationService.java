package com.example.demo.service;

import com.example.demo.dto.ReservationDTO;
import com.example.demo.mapper.ReservationMapper;
import com.example.demo.model.Reservation;
import com.example.demo.model.ReservationStatus;
import com.example.demo.model.Restaurant;
import com.example.demo.model.User;
import com.example.demo.repository.ReservationRepository;
import com.example.demo.repository.RestaurantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReservationService {

    @Autowired
    private ReservationRepository reservationRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private UserService userService;

    public UserService getUserService() {
        return userService;
    }

    public ReservationDTO createReservation(ReservationDTO dto, User customer) {
        Restaurant restaurant = restaurantRepository.findById(dto.getRestaurantId())
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));

        LocalDate date = LocalDate.parse(dto.getReservationDate());
        LocalTime time = LocalTime.parse(dto.getReservationTime());

        if (restaurant.getOpeningTime().isAfter(time) || restaurant.getClosingTime().isBefore(time)) {
            throw new RuntimeException("Reservation time outside opening hours");
        }

        long currentConfirmed = reservationRepository.countByRestaurantAndReservationDateAndReservationTimeAndStatus(restaurant, date, time, ReservationStatus.CONFIRMED);
        if (currentConfirmed >= restaurant.getTotalTables()) {
            throw new RuntimeException("No available tables at this time");
        }

        Reservation reservation = ReservationMapper.toEntity(dto, restaurant, customer);
        reservation.setStatus(ReservationStatus.PENDING);
        Reservation saved = reservationRepository.save(reservation);

        // Notify owner
        String msg = "New reservation request for " + restaurant.getName() + " on " + date + " at " + time;
        notificationService.createNotification(msg, restaurant.getOwner().getId());

        return ReservationMapper.toDTO(saved);
    }

    public List<ReservationDTO> getCustomerReservations(Long customerId) {
        List<Reservation> reservations = reservationRepository.findByCustomerId(customerId);
        return reservations.stream()
                .map(ReservationMapper::toDTO)
                .collect(Collectors.toList());
    }

    public List<ReservationDTO> getOwnerReservations(Long restaurantId, User owner) {
        Restaurant restaurant = restaurantRepository.findById(restaurantId).orElseThrow(() -> new RuntimeException("Restaurant not found"));
        if (!restaurant.getOwner().getId().equals(owner.getId())) {
            throw new RuntimeException("Not your restaurant");
        }
        List<Reservation> reservations = reservationRepository.findByRestaurantId(restaurantId);
        return reservations.stream()
                .map(ReservationMapper::toDTO)
                .collect(Collectors.toList());
    }

    public ReservationDTO updateStatus(Long reservationId, ReservationStatus status, User currentUser) {
        Reservation reservation = reservationRepository.findById(reservationId)
                .orElseThrow(() -> new RuntimeException("Reservation not found"));
        if ("OWNER".equals(currentUser.getRole()) && !reservation.getRestaurant().getOwner().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Not your restaurant's reservation");
        }
        if ("CUSTOMER".equals(currentUser.getRole()) && !reservation.getCustomer().getId().equals(currentUser.getId()) && status != ReservationStatus.CANCELLED) {
            throw new RuntimeException("Not your reservation");
        }
        reservation.setStatus(status);
        Reservation saved = reservationRepository.save(reservation);

        // Notify customer
        String msg = "Your reservation for " + reservation.getRestaurant().getName() + " has been " + status;
        notificationService.createNotification(msg, reservation.getCustomer().getId());

        return ReservationMapper.toDTO(saved);
    }

    public ReservationDTO getById(Long id) {
        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reservation not found"));
        return ReservationMapper.toDTO(reservation);
    }

    public List<ReservationDTO> getAllReservations() {
        return reservationRepository.findAll().stream()
                .map(ReservationMapper::toDTO)
                .collect(Collectors.toList());
    }

    public void deleteReservation(Long id) {
        if (!reservationRepository.existsById(id)) {
            throw new RuntimeException("Reservation not found");
        }
        reservationRepository.deleteById(id);
    }

    public ReservationDTO updateReservation(Long id, ReservationDTO dto) {
        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reservation not found"));

        Restaurant restaurant = restaurantRepository.findById(dto.getRestaurantId())
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));

        // Update fields (customer not updated)
        reservation.setReservationDate(LocalDate.parse(dto.getReservationDate()));
        reservation.setReservationTime(LocalTime.parse(dto.getReservationTime()));
        reservation.setPartySize(dto.getPartySize());
        reservation.setStatus(ReservationStatus.valueOf(dto.getStatus()));
        reservation.setRestaurant(restaurant);

        return ReservationMapper.toDTO(reservationRepository.save(reservation));
    }
}