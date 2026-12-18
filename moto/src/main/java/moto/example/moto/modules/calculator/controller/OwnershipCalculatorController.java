package moto.example.moto.modules.calculator.controller;

import moto.example.moto.config.ApiRoutes;
import moto.example.moto.modules.calculator.dto.CalculationInput;
import moto.example.moto.modules.calculator.dto.CalculationResult;
import moto.example.moto.modules.calculator.service.OwnershipCalculatorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping(ApiRoutes.Calculator.BASE) @RequiredArgsConstructor
public class OwnershipCalculatorController {
    private final OwnershipCalculatorService service;

    @PostMapping("/ownership")
    public ResponseEntity<CalculationResult> calculate(@Valid @RequestBody CalculationInput input) {
        return ResponseEntity.ok(service.calculate(input));
    }
}