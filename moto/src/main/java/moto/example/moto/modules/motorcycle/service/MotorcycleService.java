package moto.example.moto.modules.motorcycle.service;

import moto.example.moto.exception.ResourceNotFoundException;
import moto.example.moto.modules.motorcycle.dto.MotorcycleDto;
import moto.example.moto.modules.motorcycle.dto.MotorcycleFilterDto;
import moto.example.moto.modules.motorcycle.entity.Motorcycle;
import moto.example.moto.modules.motorcycle.mapper.MotorcycleMapper;
import moto.example.moto.modules.motorcycle.repository.MotorcycleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MotorcycleService {

    private final MotorcycleRepository repository;
    private final MotorcycleMapper mapper;

    public Page<MotorcycleDto> findAll(Pageable pageable) {
        return repository.findAll(pageable).map(mapper::toDto);
    }

    public MotorcycleDto findById(Long id) {
        Motorcycle entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Мотоцикл не найден: " + id));
        return mapper.toDto(entity);
    }

    public Page<MotorcycleDto> findByFilters(MotorcycleFilterDto filter, Pageable pageable) {
        return repository.findByFilters(
                filter.getCategory(),
                filter.getDifficulty(),
                filter.getMinEngine(),
                filter.getMaxEngine(),
                filter.getMinYear(),
                filter.getMaxYear(),
                filter.getMaxPrice(),
                pageable
        ).map(mapper::toDto);
    }

    public List<MotorcycleDto> findPopular() {
        return repository.findByIsPopularTrue().stream()
                .map(mapper::toDto)
                .toList();
    }

    public List<MotorcycleDto> findNew() {
        return repository.findByIsNewTrue().stream()
                .map(mapper::toDto)
                .toList();
    }

    @Transactional
    public MotorcycleDto create(MotorcycleDto dto) {
        Motorcycle entity = mapper.toEntity(dto);
        return mapper.toDto(repository.save(entity));
    }

    @Transactional
    public MotorcycleDto update(Long id, MotorcycleDto dto) {
        Motorcycle entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Мотоцикл не найден: " + id));
        mapper.updateEntity(dto, entity);
        return mapper.toDto(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Мотоцикл не найден: " + id);
        }
        repository.deleteById(id);
    }
}