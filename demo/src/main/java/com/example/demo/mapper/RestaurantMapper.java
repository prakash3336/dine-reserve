package com.example.demo.mapper;

import com.example.demo.dto.RestaurantDTO;
import com.example.demo.model.Restaurant;

import java.time.LocalTime;

public class RestaurantMapper {

    public static Restaurant toEntity(RestaurantDTO dto) {
        Restaurant restaurant = new Restaurant();
        restaurant.setId(dto.getId());
        restaurant.setName(dto.getName());
        restaurant.setAddress(dto.getAddress());
        restaurant.setPhoneNumber(dto.getPhoneNumber());
        restaurant.setCuisine(dto.getCuisine());
        restaurant.setTotalTables(dto.getTotalTables());
        restaurant.setOpeningTime(dto.getOpeningTime());
        restaurant.setClosingTime(dto.getClosingTime());
        // Owner set in service
        return restaurant;
    }

    public static RestaurantDTO toDTO(Restaurant restaurant) {
        return new RestaurantDTO(restaurant.getId(), restaurant.getName(), restaurant.getAddress(), restaurant.getPhoneNumber(), restaurant.getCuisine(),
                restaurant.getTotalTables(), restaurant.getOpeningTime(), restaurant.getClosingTime(), restaurant.getOwner().getId());
    }

    public static LocalTime stringToLocalTime(String timeStr) {
        return LocalTime.parse(timeStr);
    }
}