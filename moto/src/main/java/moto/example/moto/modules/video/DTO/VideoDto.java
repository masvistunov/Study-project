package moto.example.moto.modules.video.dto;

import moto.example.moto.modules.video.entity.Video;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VideoDto {

    private Long id;

    @NotBlank(message = "Название обязательно")
    private String title;

    private String description;

    @NotNull(message = "Категория обязательна")
    private Video.Category category;

    @NotBlank(message = "YouTube URL обязателен")
    private String youtubeUrl;

    private String youtubeId;

    private Integer duration;

    private Set<Long> motorcycleIds;

    private Boolean isPublished;

    private Integer viewsCount;

    private LocalDateTime createdAt;

    private String embedUrl;
}