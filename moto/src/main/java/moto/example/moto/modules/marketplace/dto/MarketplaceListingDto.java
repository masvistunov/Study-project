package moto.example.moto.modules.marketplace.dto;

import moto.example.moto.modules.marketplace.entity.MarketplaceListing;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class MarketplaceListingDto {
    private Long id;
    private String title;
    private String description;
    private BigDecimal price;
    private String imageUrl;
    private String sellerName;
    private String sellerEmail;
    private LocalDate postedDate;
    private Boolean isBoosted;
    private Boolean isFeatured;
    private MarketplaceListing.Status status;
}