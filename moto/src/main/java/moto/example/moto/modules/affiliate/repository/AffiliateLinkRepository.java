package moto.example.moto.modules.affiliate.repository;

import moto.example.moto.modules.affiliate.entity.AffiliateLink;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AffiliateLinkRepository extends JpaRepository<AffiliateLink, Long> {
    List<AffiliateLink> findByMotorcycleId(Long motorcycleId);
    List<AffiliateLink> findByCategory(AffiliateLink.Category category);
}