package com.example.demo.controller;

import com.example.demo.dto.TableDTO;
import com.example.demo.service.TableEntityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/restaurants/{restaurantId}/tables")
public class TableEntityController {

    @Autowired
    private TableEntityService tableEntityService;

    @GetMapping
    public ResponseEntity<List<TableDTO>> getAllTables(@PathVariable Long restaurantId) {
        return ResponseEntity.ok(tableEntityService.getAllTables(restaurantId));
    }

    @PostMapping
    public ResponseEntity<TableDTO> addTable(@PathVariable Long restaurantId, @RequestBody TableDTO dto) {
        TableDTO saved = tableEntityService.addTable(restaurantId, dto);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @PutMapping("/{tableId}")
    public ResponseEntity<TableDTO> updateTable(@PathVariable Long restaurantId, @PathVariable Long tableId, @RequestBody TableDTO dto) {
        dto.setId(tableId);
        dto.setRestaurantId(restaurantId);
        TableDTO updated = tableEntityService.updateTable(tableId, dto);
        if (updated != null) return ResponseEntity.ok(updated);
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{tableId}")
    public ResponseEntity<Void> deleteTable(@PathVariable Long restaurantId, @PathVariable Long tableId) {
        if (tableEntityService.deleteTable(tableId)) return ResponseEntity.noContent().build();
        return ResponseEntity.notFound().build();
    }
}
