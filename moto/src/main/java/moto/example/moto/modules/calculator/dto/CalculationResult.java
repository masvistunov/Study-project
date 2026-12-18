package moto.example.moto.modules.calculator.dto;

import lombok.*;
import java.math.BigDecimal;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CalculationResult {
    private BigDecimal monthlyPurchaseCost;
    private BigDecimal monthlyFuelCost;
    private BigDecimal monthlyInsuranceCost;
    private BigDecimal monthlyMaintenanceCost;
    private BigDecimal monthlyGearCost;
    private BigDecimal totalMonthlyCost;
    private BigDecimal totalYearlyCost;
}