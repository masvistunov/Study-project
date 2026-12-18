package moto.example.moto.modules.ride.controller;
import moto.example.moto.config.ApiRoutes;
import moto.example.moto.modules.ride.dto.RideDto;
import moto.example.moto.modules.ride.service.RideService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping(ApiRoutes.Rides.BASE) @RequiredArgsConstructor
public class RideController {
    private final RideService service;

    @GetMapping public ResponseEntity<List<RideDto>> getAll() { return ResponseEntity.ok(service.findAll()); }
    @GetMapping("/{id}") public ResponseEntity<RideDto> getById(@PathVariable Long id) { return ResponseEntity.ok(service.findById(id)); }
    @PostMapping public ResponseEntity<RideDto> create(@Valid @RequestBody RideDto dto) { return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto)); }
    @PostMapping("/{id}/signup") public ResponseEntity<RideDto> signup(@PathVariable Long id) { return ResponseEntity.ok(service.incrementSignup(id)); }
}