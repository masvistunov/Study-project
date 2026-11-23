package moto.example.moto.modules.video.service;

import moto.example.moto.exception.ResourceNotFoundException;
import moto.example.moto.modules.video.dto.VideoDto;
import moto.example.moto.modules.video.entity.Video;
import moto.example.moto.modules.video.mapper.VideoMapper;
import moto.example.moto.modules.video.repository.VideoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class VideoService {

    private final VideoRepository repository;
    private final VideoMapper mapper;

    public Page<VideoDto> findAll(Pageable pageable) {
        return repository.findAll(pageable).map(mapper::toDto);
    }

    public VideoDto findById(Long id) {
        Video entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Видео не найдено: " + id));
        return mapper.toDto(entity);
    }

    public List<VideoDto> findByCategory(Video.Category category) {
        return repository.findByCategory(category, Pageable.unpaged())
                .getContent().stream()
                .map(mapper::toDto)
                .toList();
    }

    public List<VideoDto> findByMotorcycleId(Long motorcycleId) {
        return repository.findByMotorcycleId(motorcycleId).stream()
                .map(mapper::toDto)
                .toList();
    }

    public List<VideoDto> findPublished() {
        return repository.findByIsPublishedTrue().stream()
                .map(mapper::toDto)
                .toList();
    }

    @Transactional
    public VideoDto create(VideoDto dto) {
        Video entity = mapper.toEntity(dto);
        return mapper.toDto(repository.save(entity));
    }

    @Transactional
    public VideoDto update(Long id, VideoDto dto) {
        Video entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Видео не найдено: " + id));
        mapper.updateEntity(dto, entity);
        return mapper.toDto(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Видео не найдено: " + id);
        }
        repository.deleteById(id);
    }
}