package moto.example.moto.modules.affiliate.dto;

import moto.example.moto.modules.affiliate.entity.AffiliateLink;
import lombok.*;
import java.math.BigDecimal;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AffiliateLinkDto {
    private Long id;
    private String productName;
    private String affiliateUrl;
    private String imageUrl;
    private BigDecimal price;
    private String shopName;
    private AffiliateLink.Category category;
    private Long motorcycleId;
}