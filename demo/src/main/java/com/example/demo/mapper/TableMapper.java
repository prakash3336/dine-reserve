package com.example.demo.mapper;

import com.example.demo.dto.TableDTO;
import com.example.demo.model.Restaurant;
import com.example.demo.model.TableEntity;

public class TableMapper {

    public static TableDTO toDTO(TableEntity entity) {
        TableDTO dto = new TableDTO();
        dto.setId(entity.getId());
        dto.setTableNumber(entity.getTableNumber());
        dto.setSeatingCapacity(entity.getSeatingCapacity());
        dto.setRestaurantId(entity.getRestaurant().getId());
        return dto;
    }

    public static TableEntity toEntity(TableDTO dto, Restaurant restaurant) {
        TableEntity entity = new TableEntity();
        entity.setId(dto.getId());
        entity.setTableNumber(dto.getTableNumber());
        entity.setSeatingCapacity(dto.getSeatingCapacity());
        entity.setRestaurant(restaurant);
        return entity;
    }
}