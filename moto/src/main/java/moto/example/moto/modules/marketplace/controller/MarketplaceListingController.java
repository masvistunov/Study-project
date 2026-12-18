package moto.example.moto.modules.marketplace.controller;

import moto.example.moto.config.ApiRoutes;
import moto.example.moto.modules.marketplace.dto.MarketplaceListingDto;
import moto.example.moto.modules.marketplace.service.MarketplaceListingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping(ApiRoutes.Marketplace.BASE) @RequiredArgsConstructor
public class MarketplaceListingController {
    private final MarketplaceListingService service;

    @GetMapping public ResponseEntity<List<MarketplaceListingDto>> getAll() { return ResponseEntity.ok(service.getActive()); }
    @GetMapping("/boosted") public ResponseEntity<List<MarketplaceListingDto>> getBoosted() { return ResponseEntity.ok(service.getBoosted()); }
    @PostMapping public ResponseEntity<MarketplaceListingDto> create(@Valid @RequestBody MarketplaceListingDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));
    }
    @PostMapping("/{id}/boost") public ResponseEntity<MarketplaceListingDto> boost(@PathVariable Long id) {
        return ResponseEntity.ok(service.boost(id));
    }
}