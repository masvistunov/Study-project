package moto.example.moto.modules.affiliate.controller;

import moto.example.moto.config.ApiRoutes;
import moto.example.moto.modules.affiliate.dto.AffiliateLinkDto;
import moto.example.moto.modules.affiliate.entity.AffiliateLink;
import moto.example.moto.modules.affiliate.service.AffiliateLinkService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping(ApiRoutes.Affiliates.BASE) @RequiredArgsConstructor
public class AffiliateLinkController {
    private final AffiliateLinkService service;

    @GetMapping("/motorcycle/{motorcycleId}")
    public ResponseEntity<List<AffiliateLinkDto>> getByMotorcycle(@PathVariable Long motorcycleId) {
        return ResponseEntity.ok(service.findByMotorcycleId(motorcycleId));
    }
    @GetMapping("/category/{category}")
    public ResponseEntity<List<AffiliateLinkDto>> getByCategory(@PathVariable AffiliateLink.Category category) {
        return ResponseEntity.ok(service.findByCategory(category));
    }
    @PostMapping
    public ResponseEntity<AffiliateLinkDto> create(@Valid @RequestBody AffiliateLinkDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));
    }
}