package moto.example.moto.modules.consultation.mapper;

import moto.example.moto.modules.consultation.dto.ConsultationRequestDto;
import moto.example.moto.modules.consultation.entity.ConsultationRequest;
import moto.example.moto.modules.motorcycle.entity.Motorcycle;
import moto.example.moto.modules.motorcycle.repository.MotorcycleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ConsultationMapper {

    private final MotorcycleRepository motorcycleRepository;

    public ConsultationRequestDto toDto(ConsultationRequest entity) {
        if (entity == null) return null;

        Long motorcycleId = entity.getMotorcycleInterest() != null
                ? entity.getMotorcycleInterest().getId() : null;

        return ConsultationRequestDto.builder()
                .id(entity.getId())
                .name(entity.getName())
                .email(entity.getEmail())
                .phone(entity.getPhone())
                .topic(entity.getTopic())
                .message(entity.getMessage())
                .motorcycleId(motorcycleId)
                .status(entity.getStatus())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .processedAt(entity.getProcessedAt())
                .build();
    }

    public ConsultationRequest toEntity(ConsultationRequestDto dto) {
        if (dto == null) return null;

        Motorcycle motorcycle = null;
        if (dto.getMotorcycleId() != null) {
            motorcycle = motorcycleRepository.findById(dto.getMotorcycleId()).orElse(null);
        }

        return ConsultationRequest.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .phone(dto.getPhone())
                .topic(dto.getTopic())
                .message(dto.getMessage())
                .motorcycleInterest(motorcycle)
                .build();
    }
}