package moto.example.moto.modules.motorcycle.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "motorcycles", indexes = {
        @Index(name = "idx_motorcycle_brand_model", columnList = "brand,model"),
        @Index(name = "idx_motorcycle_category", columnList = "category"),
        @Index(name = "idx_motorcycle_difficulty", columnList = "difficulty")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Motorcycle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Марка обязательна")
    @Size(max = 100)
    @Column(nullable = false, length = 100)
    private String brand;

    @NotBlank(message = "Модель обязательна")
    @Size(max = 100)
    @Column(nullable = false, length = 100)
    private String model;

    @NotNull(message = "Год выпуска обязателен")
    @Min(value = 1950, message = "Год не может быть раньше 1950")
    @Max(value = 2026, message = "Год не может быть позже 2026")
    @Column(nullable = false)
    private Integer manufactureYear;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Category category;

    @NotNull(message = "Объем двигателя обязателен")
    @Min(value = 50, message = "Объем двигателя не может быть меньше 50 см³")
    @Column(name = "engine_capacity", nullable = false)
    private Integer engineCapacity;

    @NotNull(message = "Мощность обязательна")
    @Min(value = 1)
    @Column(nullable = false)
    private Integer power;

    @NotNull(message = "Вес обязателен")
    @Min(value = 1)
    @Column(nullable = false)
    private Integer weight;

    @NotNull(message = "Расход топлива обязателен")
    @DecimalMin(value = "0.1")
    @Column(name = "fuel_consumption", nullable = false, precision = 4, scale = 1)
    private BigDecimal fuelConsumption;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private Difficulty difficulty = Difficulty.BEGINNER;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String pros;

    @Column(columnDefinition = "TEXT")
    private String cons;

    @DecimalMin(value = "0.0")
    @Column(name = "price_new", precision = 10, scale = 2)
    private BigDecimal priceNew;

    @DecimalMin(value = "0.0")
    @Column(name = "price_used_avg", precision = 10, scale = 2)
    private BigDecimal priceUsedAvg;

    @DecimalMin(value = "0.0")
    @Column(name = "maintenance_cost_yearly", precision = 10, scale = 2)
    private BigDecimal maintenanceCostYearly;

    @Column(length = 500)
    private String image;

    @Column(name = "is_popular")
    @Builder.Default
    private Boolean isPopular = false;

    @Column(name = "is_new")
    @Builder.Default
    private Boolean isNew = false;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public String getFullName() {
        return brand + " " + model;
    }

    public enum Category {
        SPORT, NAKED, TOURING, CRUISER, ENDURO, SCOOTER
    }

    public enum Difficulty {
        BEGINNER, INTERMEDIATE, ADVANCED
    }
}