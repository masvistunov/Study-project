package moto.example.moto.modules.post.dto;
import lombok.*;
import java.time.LocalDateTime;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class PostDto {
    private Long id; private String authorName; private String authorHandle; private String authorAvatar;
    private String content; private String imageUrl; private String bike; private String location;
    private Integer likes; private LocalDateTime createdAt;
}