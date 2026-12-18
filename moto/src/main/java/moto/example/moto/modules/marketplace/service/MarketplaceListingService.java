package moto.example.moto.modules.marketplace.service;

import moto.example.moto.modules.marketplace.dto.MarketplaceListingDto;
import moto.example.moto.modules.marketplace.entity.MarketplaceListing;
import moto.example.moto.modules.marketplace.repository.MarketplaceListingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;

@Service @RequiredArgsConstructor @Transactional(readOnly = true)
public class MarketplaceListingService {
    private final MarketplaceListingRepository repository;

    public List<MarketplaceListingDto> getActive() {
        return repository.findByStatusOrderByPostedDateDesc(MarketplaceListing.Status.ACTIVE).stream()
                .map(this::toDto).toList();
    }
    public List<MarketplaceListingDto> getBoosted() {
        return repository.findByIsBoostedTrueAndStatus(MarketplaceListing.Status.ACTIVE).stream()
                .map(this::toDto).toList();
    }
    @Transactional
    public MarketplaceListingDto create(MarketplaceListingDto dto) {
        MarketplaceListing entity = MarketplaceListing.builder()
                .title(dto.getTitle()).description(dto.getDescription()).price(dto.getPrice())
                .imageUrl(dto.getImageUrl()).sellerName(dto.getSellerName()).sellerEmail(dto.getSellerEmail())
                .postedDate(LocalDate.now()).build();
        return toDto(repository.save(entity));
    }
    @Transactional
    public MarketplaceListingDto boost(Long id) {
        MarketplaceListing listing = repository.findById(id).orElseThrow();
        listing.setIsBoosted(true);
        return toDto(repository.save(listing));
    }

    private MarketplaceListingDto toDto(MarketplaceListing e) {
        return MarketplaceListingDto.builder().id(e.getId()).title(e.getTitle()).description(e.getDescription())
                .price(e.getPrice()).imageUrl(e.getImageUrl()).sellerName(e.getSellerName())
                .sellerEmail(e.getSellerEmail()).postedDate(e.getPostedDate()).isBoosted(e.getIsBoosted())
                .isFeatured(e.getIsFeatured()).status(e.getStatus()).build();
    }
}