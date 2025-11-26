package com.example.demo.controller;

import com.example.demo.dto.RestaurantDTO;
import com.example.demo.model.User;
import com.example.demo.service.RestaurantService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
public class RestaurantController {

    private static final Logger logger = LoggerFactory.getLogger(RestaurantController.class);

    @Autowired
    private RestaurantService restaurantService;

    // Public APIs
    @GetMapping
    public ResponseEntity<List<RestaurantDTO>> getAllRestaurants() {
        logger.debug("Fetching all restaurants");
        return ResponseEntity.ok(restaurantService.getAllRestaurants());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RestaurantDTO> getRestaurantById(@PathVariable Long id) {
        logger.debug("Fetching restaurant with id: {}", id);
        RestaurantDTO dto = restaurantService.getRestaurantById(id);
        if (dto != null) return ResponseEntity.ok(dto);
        return ResponseEntity.notFound().build();
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'OWNER')")
    public ResponseEntity<RestaurantDTO> createRestaurant(@Valid @RequestBody RestaurantDTOWithStringTimes dto) {
        logger.debug("Creating restaurant: {}", dto.getName());
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        if ("OWNER".equals(auth.getAuthorities().stream().findFirst().get().getAuthority().replace("ROLE_", ""))) {
            dto.setOwnerId(restaurantService.getUserService().findByEmail(email).orElseThrow().getId());
        } // For ADMIN, ownerId from DTO
        return new ResponseEntity<>(restaurantService.createRestaurant(dto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'OWNER')")
    public ResponseEntity<RestaurantDTO> updateRestaurant(@PathVariable Long id, @Valid @RequestBody RestaurantDTOWithStringTimes dto) {
        logger.debug("Updating restaurant with id: {}", id);
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        User currentUser = restaurantService.getUserService().findByEmail(email).orElseThrow();
        RestaurantDTO existing = restaurantService.getRestaurantById(id);
        if (existing == null || ("OWNER".equals(currentUser.getRole()) && !existing.getOwnerId().equals(currentUser.getId()))) {
            return ResponseEntity.notFound().build();
        }
        RestaurantDTO updated = restaurantService.updateRestaurant(id, dto);
        if (updated != null) return ResponseEntity.ok(updated);
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'OWNER')")
    public ResponseEntity<Void> deleteRestaurant(@PathVariable Long id) {
        logger.debug("Deleting restaurant with id: {}", id);
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        User currentUser = restaurantService.getUserService().findByEmail(email).orElseThrow();
        RestaurantDTO existing = restaurantService.getRestaurantById(id);
        if (existing == null || ("OWNER".equals(currentUser.getRole()) && !existing.getOwnerId().equals(currentUser.getId()))) {
            return ResponseEntity.notFound().build();
        }
        if (restaurantService.deleteRestaurant(id)) return ResponseEntity.noContent().build();
        return ResponseEntity.notFound().build();
    }

    // Owner-only APIs
    @PostMapping("/owner")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<RestaurantDTO> createRestaurantByOwner(@Valid @RequestBody RestaurantDTOWithStringTimes dto) {
        logger.debug("Owner creating restaurant: {}", dto.getName());
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        dto.setOwnerId(restaurantService.getUserService().findByEmail(email).orElseThrow().getId());
        return new ResponseEntity<>(restaurantService.createRestaurant(dto), HttpStatus.CREATED);
    }

    @PutMapping("/owner/{id}")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<RestaurantDTO> updateRestaurantByOwner(@PathVariable Long id, @Valid @RequestBody RestaurantDTOWithStringTimes dto) {
        logger.debug("Owner updating restaurant with id: {}", id);
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        User owner = restaurantService.getUserService().findByEmail(email).orElseThrow();
        RestaurantDTO existing = restaurantService.getRestaurantById(id);
        if (existing == null || !existing.getOwnerId().equals(owner.getId())) {
            return ResponseEntity.notFound().build();
        }
        RestaurantDTO updated = restaurantService.updateRestaurant(id, dto);
        if (updated != null) return ResponseEntity.ok(updated);
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/owner/{id}")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<Void> deleteRestaurantByOwner(@PathVariable Long id) {
        logger.debug("Owner deleting restaurant with id: {}", id);
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        User owner = restaurantService.getUserService().findByEmail(email).orElseThrow();
        RestaurantDTO existing = restaurantService.getRestaurantById(id);
        if (existing == null || !existing.getOwnerId().equals(owner.getId())) {
            return ResponseEntity.notFound().build();
        }
        if (restaurantService.deleteRestaurant(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}

// Temporary DTO to handle String-based time inputs
class RestaurantDTOWithStringTimes extends RestaurantDTO {
    private String openingTimeStr;
    private String closingTimeStr;

    public String getOpeningTimeStr() { return openingTimeStr; }
    public void setOpeningTimeStr(String openingTimeStr) { this.openingTimeStr = openingTimeStr; }
    public String getClosingTimeStr() { return closingTimeStr; }
    public void setClosingTimeStr(String closingTimeStr) { this.closingTimeStr = closingTimeStr; }
}