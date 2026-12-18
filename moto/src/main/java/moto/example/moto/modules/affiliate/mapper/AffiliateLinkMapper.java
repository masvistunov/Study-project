package moto.example.moto.modules.affiliate.mapper;

import moto.example.moto.modules.affiliate.dto.AffiliateLinkDto;
import moto.example.moto.modules.affiliate.entity.AffiliateLink;
import org.springframework.stereotype.Component;

@Component
public class AffiliateLinkMapper {
    public AffiliateLinkDto toDto(AffiliateLink e) {
        if (e == null) return null;
        return AffiliateLinkDto.builder().id(e.getId()).productName(e.getProductName())
                .affiliateUrl(e.getAffiliateUrl()).imageUrl(e.getImageUrl()).price(e.getPrice())
                .shopName(e.getShopName()).category(e.getCategory()).motorcycleId(e.getMotorcycleId()).build();
    }
    public AffiliateLink toEntity(AffiliateLinkDto d) {
        if (d == null) return null;
        return AffiliateLink.builder().productName(d.getProductName()).affiliateUrl(d.getAffiliateUrl())
                .imageUrl(d.getImageUrl()).price(d.getPrice()).shopName(d.getShopName())
                .category(d.getCategory()).motorcycleId(d.getMotorcycleId()).build();
    }
}