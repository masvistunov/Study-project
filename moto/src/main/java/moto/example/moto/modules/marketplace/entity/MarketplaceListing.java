package moto.example.moto.modules.marketplace.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "marketplace_listings")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class MarketplaceListing {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank @Size(max = 200)
    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @NotNull @DecimalMin("0.0")
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Size(max = 500)
    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @NotBlank @Size(max = 100)
    @Column(name = "seller_name", nullable = false, length = 100)
    private String sellerName;

    @NotBlank @Size(max = 100)
    @Column(name = "seller_email", nullable = false, length = 100)
    private String sellerEmail;

    @NotNull
    @Column(name = "posted_date", nullable = false)
    private LocalDate postedDate;

    @Column(name = "is_boosted")
    @Builder.Default
    private Boolean isBoosted = false;

    @Column(name = "is_featured")
    @Builder.Default
    private Boolean isFeatured = false;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    @Builder.Default
    private Status status = Status.ACTIVE;

    public enum Status { ACTIVE, SOLD, EXPIRED }
}