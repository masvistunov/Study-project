package moto.example.moto.modules.subscription.dto;

import moto.example.moto.modules.subscription.entity.Subscription;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SubscriptionDto {
    private Long id;
    private Long userId;
    private Subscription.Tier tier;
    private LocalDate startDate;
    private LocalDate endDate;
    private BigDecimal price;
    private Boolean autoRenew;
}