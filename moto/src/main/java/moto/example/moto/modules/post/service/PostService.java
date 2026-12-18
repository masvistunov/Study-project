package moto.example.moto.modules.post.service;
import moto.example.moto.exception.ResourceNotFoundException;
import moto.example.moto.modules.post.dto.PostDto;
import moto.example.moto.modules.post.entity.Post;
import moto.example.moto.modules.post.mapper.PostMapper;
import moto.example.moto.modules.post.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor @Transactional(readOnly = true)
public class PostService {
    private final PostRepository repository;
    private final PostMapper mapper;
    public List<PostDto> findAll() { return repository.findByOrderByCreatedAtDesc().stream().map(mapper::toDto).toList(); }
    @Transactional public PostDto create(PostDto dto) { return mapper.toDto(repository.save(mapper.toEntity(dto))); }
    @Transactional public PostDto like(Long id) {
        Post p = repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Post not found"));
        p.setLikes(p.getLikes() + 1);
        return mapper.toDto(repository.save(p));
    }
}