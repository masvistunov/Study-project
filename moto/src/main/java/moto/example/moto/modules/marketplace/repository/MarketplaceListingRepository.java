package moto.example.moto.modules.marketplace.repository;

import moto.example.moto.modules.marketplace.entity.MarketplaceListing;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MarketplaceListingRepository extends JpaRepository<MarketplaceListing, Long> {
    List<MarketplaceListing> findByStatusOrderByPostedDateDesc(MarketplaceListing.Status status);
    List<MarketplaceListing> findByIsBoostedTrueAndStatus(MarketplaceListing.Status status);
}