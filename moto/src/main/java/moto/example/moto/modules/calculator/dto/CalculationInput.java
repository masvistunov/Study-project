package moto.example.moto.modules.calculator.dto;

import lombok.*;
import java.math.BigDecimal;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CalculationInput {
    private BigDecimal price;
    private Integer years;
    private BigDecimal insuranceYearly;
    private Integer monthlyMileage;
    private BigDecimal fuelConsumption;
    private BigDecimal fuelPrice;
    private BigDecimal maintenanceYearly;
    private BigDecimal gearCost;
}