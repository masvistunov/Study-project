package moto.example.moto.modules.consultation.service;

import moto.example.moto.exception.ResourceNotFoundException;
import moto.example.moto.modules.consultation.dto.ConsultationRequestDto;
import moto.example.moto.modules.consultation.entity.ConsultationRequest;
import moto.example.moto.modules.consultation.mapper.ConsultationMapper;
import moto.example.moto.modules.consultation.repository.ConsultationRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ConsultationService {

    private final ConsultationRequestRepository repository;
    private final ConsultationMapper mapper;

    public Page<ConsultationRequestDto> findAll(Pageable pageable) {
        return repository.findAll(pageable).map(mapper::toDto);
    }

    public ConsultationRequestDto findById(Long id) {
        ConsultationRequest entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Заявка не найдена: " + id));
        return mapper.toDto(entity);
    }

    public List<ConsultationRequestDto> findByEmail(String email) {
        return repository.findByEmail(email).stream()
                .map(mapper::toDto)
                .toList();
    }

    @Transactional
    public ConsultationRequestDto create(ConsultationRequestDto dto) {
        ConsultationRequest entity = mapper.toEntity(dto);
        return mapper.toDto(repository.save(entity));
    }

    @Transactional
    public ConsultationRequestDto updateStatus(Long id, ConsultationRequest.Status status) {
        ConsultationRequest entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Заявка не найдена: " + id));
        entity.setStatus(status);
        if (status == ConsultationRequest.Status.COMPLETED ||
                status == ConsultationRequest.Status.IN_PROGRESS) {
            entity.setProcessedAt(LocalDateTime.now());
        }
        return mapper.toDto(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Заявка не найдена: " + id);
        }
        repository.deleteById(id);
    }
}