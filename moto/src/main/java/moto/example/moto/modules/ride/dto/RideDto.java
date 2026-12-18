package moto.example.moto.modules.ride.dto;
import moto.example.moto.modules.ride.entity.Ride;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class RideDto {
    private Long id;
    private String title;
    private String description;
    private LocalDate date;
    private String location;
    private Integer distanceKm;
    private Ride.Difficulty difficulty;
    private Integer maxRiders;
    private String imageUrl;
    private Integer signupCount;
    private LocalDateTime createdAt;
}