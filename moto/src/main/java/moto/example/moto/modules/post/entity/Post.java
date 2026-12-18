package moto.example.moto.modules.post.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity @Table(name = "posts")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Post {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @NotBlank @Size(max = 100) @Column(nullable = false, length = 100) private String authorName;
    @Size(max = 50) @Column(length = 50) private String authorHandle;
    @Size(max = 500) @Column(name = "author_avatar", length = 500) private String authorAvatar;
    @NotBlank @Column(columnDefinition = "TEXT", nullable = false) private String content;
    @Size(max = 500) @Column(name = "image_url", length = 500) private String imageUrl;
    @Size(max = 100) @Column(length = 100) private String bike;
    @Size(max = 100) @Column(length = 100) private String location;
    @Column @Builder.Default private Integer likes = 0;
    @CreationTimestamp @Column(name = "created_at", updatable = false) private LocalDateTime createdAt;
}