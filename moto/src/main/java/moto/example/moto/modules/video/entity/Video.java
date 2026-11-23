package moto.example.moto.modules.video.entity;

import moto.example.moto.modules.motorcycle.entity.Motorcycle;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Entity
@Table(name = "videos", indexes = {
        @Index(name = "idx_video_category", columnList = "category"),
        @Index(name = "idx_video_published", columnList = "is_published")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Video {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Название обязательно")
    @Size(max = 200)
    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Category category;

    @NotBlank(message = "YouTube URL обязателен")
    @Column(name = "youtube_url", nullable = false, length = 500)
    private String youtubeUrl;

    @Column(name = "youtube_id", length = 20)
    private String youtubeId;

    private Integer duration;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
            name = "video_motorcycles",
            joinColumns = @JoinColumn(name = "video_id"),
            inverseJoinColumns = @JoinColumn(name = "motorcycle_id")
    )
    @Builder.Default
    private Set<Motorcycle> motorcycles = new HashSet<>();

    @Column(name = "is_published")
    @Builder.Default
    private Boolean isPublished = true;

    @Column(name = "views_count")
    @Builder.Default
    private Integer viewsCount = 0;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    @PreUpdate
    private void extractYoutubeId() {
        if (youtubeUrl != null && (youtubeId == null || youtubeId.isEmpty())) {
            youtubeId = extractIdFromUrl(youtubeUrl);
        }
    }

    public static String extractIdFromUrl(String url) {
        String[] patterns = {
                "(?:v=|/)([0-9A-Za-z_-]{11}).*",
                "youtu\\.be/([0-9A-Za-z_-]{11})"
        };
        for (String pattern : patterns) {
            Matcher matcher = Pattern.compile(pattern).matcher(url);
            if (matcher.find()) {
                return matcher.group(1);
            }
        }
        return null;
    }

    public String getEmbedUrl() {
        return youtubeId != null ? "https://www.youtube.com/embed/" + youtubeId : null;
    }

    public enum Category {
        MAINTENANCE, REPAIR, ASSEMBLY, RIDING, SAFETY
    }
}