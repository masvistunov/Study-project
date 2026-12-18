package moto.example.moto.modules.post.mapper;
import moto.example.moto.modules.post.dto.PostDto;
import moto.example.moto.modules.post.entity.Post;
import org.springframework.stereotype.Component;

@Component
public class PostMapper {
    public PostDto toDto(Post e) {
        if (e == null) return null;
        return PostDto.builder().id(e.getId()).authorName(e.getAuthorName()).authorHandle(e.getAuthorHandle())
                .authorAvatar(e.getAuthorAvatar()).content(e.getContent()).imageUrl(e.getImageUrl())
                .bike(e.getBike()).location(e.getLocation()).likes(e.getLikes()).createdAt(e.getCreatedAt()).build();
    }
    public Post toEntity(PostDto d) {
        if (d == null) return null;
        return Post.builder().authorName(d.getAuthorName()).authorHandle(d.getAuthorHandle()).authorAvatar(d.getAuthorAvatar())
                .content(d.getContent()).imageUrl(d.getImageUrl()).bike(d.getBike()).location(d.getLocation()).likes(d.getLikes()).build();
    }
}