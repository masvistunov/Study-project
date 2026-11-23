package moto.example.moto.modules.video.controller;

import moto.example.moto.config.ApiRoutes;
import moto.example.moto.modules.video.dto.VideoDto;
import moto.example.moto.modules.video.entity.Video;
import moto.example.moto.modules.video.service.VideoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(ApiRoutes.Videos.BASE)
@RequiredArgsConstructor
public class VideoController {

    private final VideoService service;

    @GetMapping
    public ResponseEntity<Page<VideoDto>> getAll(@PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(service.findAll(pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<VideoDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<VideoDto>> getByCategory(@PathVariable Video.Category category) {
        return ResponseEntity.ok(service.findByCategory(category));
    }

    @GetMapping("/motorcycle/{motorcycleId}")
    public ResponseEntity<List<VideoDto>> getByMotorcycle(@PathVariable Long motorcycleId) {
        return ResponseEntity.ok(service.findByMotorcycleId(motorcycleId));
    }

    @GetMapping("/published")
    public ResponseEntity<List<VideoDto>> getPublished() {
        return ResponseEntity.ok(service.findPublished());
    }

    @PostMapping
    public ResponseEntity<VideoDto> create(@Valid @RequestBody VideoDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<VideoDto> update(@PathVariable Long id, @Valid @RequestBody VideoDto dto) {
        return ResponseEntity.ok(service.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}