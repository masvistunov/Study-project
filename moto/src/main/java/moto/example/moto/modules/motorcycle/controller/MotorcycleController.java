package moto.example.moto.modules.motorcycle.controller;

import moto.example.moto.config.ApiRoutes;
import moto.example.moto.modules.motorcycle.dto.MotorcycleDto;
import moto.example.moto.modules.motorcycle.dto.MotorcycleFilterDto;
import moto.example.moto.modules.motorcycle.service.MotorcycleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(ApiRoutes.Motorcycles.BASE)
@RequiredArgsConstructor
public class MotorcycleController {

    private final MotorcycleService service;

    @GetMapping
    public ResponseEntity<Page<MotorcycleDto>> getAll(
            MotorcycleFilterDto filter,
            @PageableDefault(size = 20) Pageable pageable
    ) {
        return ResponseEntity.ok(service.findByFilters(filter, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<MotorcycleDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @GetMapping("/popular")
    public ResponseEntity<List<MotorcycleDto>> getPopular() {
        return ResponseEntity.ok(service.findPopular());
    }

    @GetMapping("/new")
    public ResponseEntity<List<MotorcycleDto>> getNew() {
        return ResponseEntity.ok(service.findNew());
    }

    @PostMapping
    public ResponseEntity<MotorcycleDto> create(@Valid @RequestBody MotorcycleDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MotorcycleDto> update(
            @PathVariable Long id,
            @Valid @RequestBody MotorcycleDto dto
    ) {
        return ResponseEntity.ok(service.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}