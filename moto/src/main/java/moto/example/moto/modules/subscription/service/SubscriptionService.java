package moto.example.moto.modules.subscription.service;

import moto.example.moto.modules.subscription.dto.SubscriptionDto;
import moto.example.moto.modules.subscription.entity.Subscription;
import moto.example.moto.modules.subscription.repository.SubscriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;

@Service @RequiredArgsConstructor @Transactional(readOnly = true)
public class SubscriptionService {
    private final SubscriptionRepository repository;

    public SubscriptionDto findByUserId(Long userId) {
        return repository.findByUserId(userId).map(this::toDto).orElse(null);
    }

    @Transactional
    public SubscriptionDto subscribe(Long userId, Subscription.Tier tier) {
        BigDecimal price = switch (tier) {
            case PRO -> new BigDecimal("999");
            case MASTER -> new BigDecimal("2999");
            default -> BigDecimal.ZERO;
        };
        Subscription sub = Subscription.builder()
                .userId(userId).tier(tier).startDate(LocalDate.now())
                .endDate(LocalDate.now().plusMonths(1)).price(price).autoRenew(true).build();
        return toDto(repository.save(sub));
    }

    private SubscriptionDto toDto(Subscription e) {
        return SubscriptionDto.builder().id(e.getId()).userId(e.getUserId()).tier(e.getTier())
                .startDate(e.getStartDate()).endDate(e.getEndDate()).price(e.getPrice())
                .autoRenew(e.getAutoRenew()).build();
    }
}
