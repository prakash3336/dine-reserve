package com.example.demo.service;

import com.example.demo.dto.RestaurantDTO;
import com.example.demo.mapper.RestaurantMapper;
import com.example.demo.model.Restaurant;
import com.example.demo.model.User;
import com.example.demo.repository.RestaurantRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class RestaurantService {

    private static final Logger logger = LoggerFactory.getLogger(RestaurantService.class);

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private UserService userService; // Added for user access

    public UserService getUserService() {
        return userService;
    }

    public List<RestaurantDTO> getAllRestaurants() {
        logger.debug("Fetching all restaurants");
        return restaurantRepository.findAll().stream()
                .map(RestaurantMapper::toDTO)
                .collect(Collectors.toList());
    }

    public RestaurantDTO getRestaurantById(Long id) {
        logger.debug("Fetching restaurant with id: {}", id);
        return restaurantRepository.findById(id)
                .map(RestaurantMapper::toDTO)
                .orElse(null);
    }

    @Transactional
    public RestaurantDTO createRestaurant(RestaurantDTO dto) {
        logger.debug("Creating restaurant: {}", dto.getName());
        // Convert String times if needed
        if (dto.getOpeningTime() == null && dto instanceof RestaurantDTOWithStringTimes) {
            RestaurantDTOWithStringTimes stringDto = (RestaurantDTOWithStringTimes) dto;
            dto.setOpeningTime(RestaurantMapper.stringToLocalTime(stringDto.getOpeningTimeStr()));
            dto.setClosingTime(RestaurantMapper.stringToLocalTime(stringDto.getClosingTimeStr()));
        }
        User owner = userService.findById(dto.getOwnerId()).orElseThrow(() -> new RuntimeException("Owner not found"));
        Restaurant restaurant = RestaurantMapper.toEntity(dto);
        restaurant.setOwner(owner);
        Restaurant saved = restaurantRepository.save(restaurant);
        return RestaurantMapper.toDTO(saved);
    }

    @Transactional
    public RestaurantDTO updateRestaurant(Long id, RestaurantDTO dto) {
        logger.debug("Updating restaurant with id: {}", id);
        Optional<Restaurant> optional = restaurantRepository.findById(id);
        if (optional.isPresent()) {
            Restaurant existing = optional.get();
            // Convert String times if needed
            if (dto.getOpeningTime() == null && dto instanceof RestaurantDTOWithStringTimes) {
                RestaurantDTOWithStringTimes stringDto = (RestaurantDTOWithStringTimes) dto;
                dto.setOpeningTime(RestaurantMapper.stringToLocalTime(stringDto.getOpeningTimeStr()));
                dto.setClosingTime(RestaurantMapper.stringToLocalTime(stringDto.getClosingTimeStr()));
            }
            existing.setName(dto.getName());
            existing.setAddress(dto.getAddress());
            existing.setPhoneNumber(dto.getPhoneNumber());
            existing.setCuisine(dto.getCuisine());
            existing.setTotalTables(dto.getTotalTables());
            existing.setOpeningTime(dto.getOpeningTime());
            existing.setClosingTime(dto.getClosingTime());
            Restaurant updated = restaurantRepository.save(existing);
            return RestaurantMapper.toDTO(updated);
        }
        logger.warn("Restaurant not found with id: {}", id);
        return null;
    }

    @Transactional
    public boolean deleteRestaurant(Long id) {
        logger.debug("Deleting restaurant with id: {}", id);
        if (restaurantRepository.existsById(id)) {
            restaurantRepository.deleteById(id);
            return true;
        }
        logger.warn("Restaurant not found with id: {}", id);
        return false;
    }
}

// Temporary DTO to handle String-based time inputs from API
class RestaurantDTOWithStringTimes extends RestaurantDTO {
    private String openingTimeStr;
    private String closingTimeStr;

    public String getOpeningTimeStr() { return openingTimeStr; }
    public void setOpeningTimeStr(String openingTimeStr) { this.openingTimeStr = openingTimeStr; }
    public String getClosingTimeStr() { return closingTimeStr; }
    public void setClosingTimeStr(String closingTimeStr) { this.closingTimeStr = closingTimeStr; }
}