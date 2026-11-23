package moto.example.moto.modules.motorcycle.dto;

import moto.example.moto.modules.motorcycle.entity.Motorcycle;
import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MotorcycleDto {

    private Long id;

    @NotBlank(message = "Марка обязательна")
    @Size(max = 100)
    private String brand;

    @NotBlank(message = "Модель обязательна")
    @Size(max = 100)
    private String model;

    @NotNull(message = "Год выпуска обязателен")
    @Min(value = 1950)
    @Max(value = 2026)
    private Integer manufactureYear;

    @NotNull(message = "Категория обязательна")
    private Motorcycle.Category category;

    @NotNull(message = "Объем двигателя обязателен")
    @Min(value = 50)
    private Integer engineCapacity;

    @NotNull(message = "Мощность обязательна")
    @Min(value = 1)
    private Integer power;

    @NotNull(message = "Вес обязателен")
    @Min(value = 1)
    private Integer weight;

    @NotNull(message = "Расход топлива обязателен")
    @DecimalMin(value = "0.1")
    private BigDecimal fuelConsumption;

    @Builder.Default
    private Motorcycle.Difficulty difficulty = Motorcycle.Difficulty.BEGINNER;

    private String description;
    private String pros;
    private String cons;

    private BigDecimal priceNew;
    private BigDecimal priceUsedAvg;
    private BigDecimal maintenanceCostYearly;

    private String image;
    private Boolean isPopular;
    private Boolean isNew;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    private String fullName;
}