package com.example.demo.service;

import com.example.demo.dto.TableDTO;
import com.example.demo.mapper.TableMapper;
import com.example.demo.model.Restaurant;
import com.example.demo.model.TableEntity;
import com.example.demo.repository.RestaurantRepository;
import com.example.demo.repository.TableEntityRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
    import java.util.Optional;
    import java.util.stream.Collectors;

@Service
public class TableEntityService {

    @Autowired
    private TableEntityRepository tableEntityRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    public List<TableDTO> getAllTables(Long restaurantId) {
        return tableEntityRepository.findByRestaurantId(restaurantId)
                .stream()
                .map(TableMapper::toDTO)
                .collect(Collectors.toList());
    }

    public TableDTO addTable(Long restaurantId, TableDTO dto) {
        Restaurant restaurant = restaurantRepository.findById(restaurantId).orElseThrow();
        TableEntity entity = TableMapper.toEntity(dto, restaurant);
        return TableMapper.toDTO(tableEntityRepository.save(entity));
    }

    public TableDTO updateTable(Long tableId, TableDTO dto) {
        Optional<TableEntity> optional = tableEntityRepository.findById(tableId);
        if (optional.isPresent()) {
            TableEntity existing = optional.get();
            existing.setTableNumber(dto.getTableNumber());
            existing.setSeatingCapacity(dto.getSeatingCapacity());
            return TableMapper.toDTO(tableEntityRepository.save(existing));
        }
        return null;
    }

    public boolean deleteTable(Long tableId) {
        if (tableEntityRepository.existsById(tableId)) {
            tableEntityRepository.deleteById(tableId);
            return true;
        }
        return false;
    }
}