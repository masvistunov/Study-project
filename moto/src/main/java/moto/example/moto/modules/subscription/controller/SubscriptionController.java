package moto.example.moto.modules.subscription.controller;

import moto.example.moto.config.ApiRoutes;
import moto.example.moto.modules.subscription.dto.SubscriptionDto;
import moto.example.moto.modules.subscription.entity.Subscription;
import moto.example.moto.modules.subscription.service.SubscriptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping(ApiRoutes.Subscriptions.BASE) @RequiredArgsConstructor
public class SubscriptionController {
    private final SubscriptionService service;

    @GetMapping("/user/{userId}")
    public ResponseEntity<SubscriptionDto> getByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(service.findByUserId(userId));
    }
    @PostMapping("/user/{userId}/tier/{tier}")
    public ResponseEntity<SubscriptionDto> subscribe(@PathVariable Long userId, @PathVariable Subscription.Tier tier) {
        return ResponseEntity.ok(service.subscribe(userId, tier));
    }
}
