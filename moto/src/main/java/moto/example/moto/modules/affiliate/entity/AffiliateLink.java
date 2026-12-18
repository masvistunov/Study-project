package moto.example.moto.modules.affiliate.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;

@Entity
@Table(name = "affiliate_links")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AffiliateLink {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank @Size(max = 200)
    @Column(nullable = false, length = 200)
    private String productName;

    @NotBlank @Column(nullable = false, length = 500)
    private String affiliateUrl;

    @Size(max = 500)
    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @DecimalMin("0.0")
    @Column(precision = 10, scale = 2)
    private BigDecimal price;

    @NotBlank @Size(max = 100)
    @Column(name = "shop_name", nullable = false, length = 100)
    private String shopName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Category category;

    private Long motorcycleId;

    public enum Category { PARTS, GEAR, ACCESSORIES, OIL, TIRES }
}