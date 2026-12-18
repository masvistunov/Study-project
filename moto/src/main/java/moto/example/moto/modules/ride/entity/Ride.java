package moto.example.moto.modules.ride.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "rides")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Ride {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank @Size(max = 200)
    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @NotNull
    @Column(nullable = false)
    private LocalDate date;

    @NotBlank @Size(max = 200)
    @Column(nullable = false, length = 200)
    private String location;

    @NotNull @Min(1)
    @Column(name = "distance_km", nullable = false)
    private Integer distanceKm;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Difficulty difficulty;

    @NotNull @Min(1)
    @Column(name = "max_riders", nullable = false)
    private Integer maxRiders;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "signup_count")
    @Builder.Default
    private Integer signupCount = 0;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public enum Difficulty { EASY, INTERMEDIATE, ADVANCED }
}