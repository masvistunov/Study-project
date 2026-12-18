package moto.example.moto.modules.post.controller;
import moto.example.moto.config.ApiRoutes;
import moto.example.moto.modules.post.dto.PostDto;
import moto.example.moto.modules.post.service.PostService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping(ApiRoutes.Posts.BASE) @RequiredArgsConstructor
public class PostController {
    private final PostService service;
    @GetMapping public ResponseEntity<List<PostDto>> getAll() { return ResponseEntity.ok(service.findAll()); }
    @PostMapping public ResponseEntity<PostDto> create(@Valid @RequestBody PostDto dto) { return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto)); }
    @PostMapping("/{id}/like") public ResponseEntity<PostDto> like(@PathVariable Long id) { return ResponseEntity.ok(service.like(id)); }
}