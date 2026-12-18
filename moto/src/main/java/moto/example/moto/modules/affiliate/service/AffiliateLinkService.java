package moto.example.moto.modules.affiliate.service;

import moto.example.moto.modules.affiliate.dto.AffiliateLinkDto;
import moto.example.moto.modules.affiliate.entity.AffiliateLink;
import moto.example.moto.modules.affiliate.mapper.AffiliateLinkMapper;
import moto.example.moto.modules.affiliate.repository.AffiliateLinkRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor @Transactional(readOnly = true)
public class AffiliateLinkService {
    private final AffiliateLinkRepository repository;
    private final AffiliateLinkMapper mapper;

    public List<AffiliateLinkDto> findByMotorcycleId(Long motorcycleId) {
        return repository.findByMotorcycleId(motorcycleId).stream().map(mapper::toDto).toList();
    }
    public List<AffiliateLinkDto> findByCategory(AffiliateLink.Category category) {
        return repository.findByCategory(category).stream().map(mapper::toDto).toList();
    }
    @Transactional
    public AffiliateLinkDto create(AffiliateLinkDto dto) {
        return mapper.toDto(repository.save(mapper.toEntity(dto)));
    }
}