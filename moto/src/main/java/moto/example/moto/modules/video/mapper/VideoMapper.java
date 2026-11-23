package moto.example.moto.modules.video.mapper;

import moto.example.moto.modules.motorcycle.entity.Motorcycle;
import moto.example.moto.modules.motorcycle.repository.MotorcycleRepository;
import moto.example.moto.modules.video.dto.VideoDto;
import moto.example.moto.modules.video.entity.Video;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class VideoMapper {

    private final MotorcycleRepository motorcycleRepository;

    public VideoDto toDto(Video entity) {
        if (entity == null) return null;

        Set<Long> motorcycleIds = entity.getMotorcycles().stream()
                .map(Motorcycle::getId)
                .collect(Collectors.toSet());

        return VideoDto.builder()
                .id(entity.getId())
                .title(entity.getTitle())
                .description(entity.getDescription())
                .category(entity.getCategory())
                .youtubeUrl(entity.getYoutubeUrl())
                .youtubeId(entity.getYoutubeId())
                .duration(entity.getDuration())
                .motorcycleIds(motorcycleIds)
                .isPublished(entity.getIsPublished())
                .viewsCount(entity.getViewsCount())
                .createdAt(entity.getCreatedAt())
                .embedUrl(entity.getEmbedUrl())
                .build();
    }

    public Video toEntity(VideoDto dto) {
        if (dto == null) return null;

        Set<Motorcycle> motorcycles = new HashSet<>();
        if (dto.getMotorcycleIds() != null) {
            motorcycles = motorcycleRepository.findAllById(dto.getMotorcycleIds())
                    .stream().collect(Collectors.toSet());
        }

        return Video.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .category(dto.getCategory())
                .youtubeUrl(dto.getYoutubeUrl())
                .duration(dto.getDuration())
                .motorcycles(motorcycles)
                .isPublished(dto.getIsPublished() != null ? dto.getIsPublished() : true)
                .build();
    }

    public void updateEntity(VideoDto dto, Video entity) {
        if (dto == null || entity == null) return;

        entity.setTitle(dto.getTitle());
        entity.setDescription(dto.getDescription());
        entity.setCategory(dto.getCategory());
        entity.setYoutubeUrl(dto.getYoutubeUrl());
        entity.setDuration(dto.getDuration());
        entity.setIsPublished(dto.getIsPublished());

        if (dto.getMotorcycleIds() != null) {
            Set<Motorcycle> motorcycles = motorcycleRepository.findAllById(dto.getMotorcycleIds())
                    .stream().collect(Collectors.toSet());
            entity.setMotorcycles(motorcycles);
        }
    }
}