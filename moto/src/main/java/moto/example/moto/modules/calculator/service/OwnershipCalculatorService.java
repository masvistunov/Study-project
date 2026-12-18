package moto.example.moto.modules.calculator.service;

import moto.example.moto.modules.calculator.dto.CalculationInput;
import moto.example.moto.modules.calculator.dto.CalculationResult;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
public class OwnershipCalculatorService {

    public CalculationResult calculate(CalculationInput input) {
        int months = input.getYears() * 12;

        // Оборачиваем Integer в BigDecimal через BigDecimal.valueOf()
        BigDecimal monthlyPurchase = input.getPrice()
                .divide(BigDecimal.valueOf(months), 2, RoundingMode.HALF_UP);

        BigDecimal monthlyFuel = BigDecimal.valueOf(input.getMonthlyMileage())
                .multiply(input.getFuelConsumption())
                .multiply(input.getFuelPrice())
                .divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);

        BigDecimal monthlyInsurance = input.getInsuranceYearly()
                .divide(BigDecimal.valueOf(12), 2, RoundingMode.HALF_UP);

        BigDecimal monthlyMaintenance = input.getMaintenanceYearly()
                .divide(BigDecimal.valueOf(12), 2, RoundingMode.HALF_UP);

        BigDecimal monthlyGear = input.getGearCost()
                .divide(BigDecimal.valueOf(months), 2, RoundingMode.HALF_UP);

        BigDecimal totalMonthly = monthlyPurchase
                .add(monthlyFuel)
                .add(monthlyInsurance)
                .add(monthlyMaintenance)
                .add(monthlyGear);

        BigDecimal totalYearly = totalMonthly.multiply(BigDecimal.valueOf(12));

        return CalculationResult.builder()
                .monthlyPurchaseCost(monthlyPurchase)
                .monthlyFuelCost(monthlyFuel)
                .monthlyInsuranceCost(monthlyInsurance)
                .monthlyMaintenanceCost(monthlyMaintenance)
                .monthlyGearCost(monthlyGear)
                .totalMonthlyCost(totalMonthly)
                .totalYearlyCost(totalYearly)
                .build();
    }
}