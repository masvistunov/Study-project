package moto.example.moto.modules.motorcycle.dto;


import moto.example.moto.modules.motorcycle.entity.Motorcycle;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MotorcycleFilterDto {
    private Motorcycle.Category category;
    private Motorcycle.Difficulty difficulty;
    private Integer minEngine;
    private Integer maxEngine;
    private Integer minYear;
    private Integer maxYear;
    private BigDecimal maxPrice;
    private String search;
}
