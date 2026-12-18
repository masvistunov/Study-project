package moto.example.moto.modules.ride.mapper;
import moto.example.moto.modules.ride.dto.RideDto;
import moto.example.moto.modules.ride.entity.Ride;
import org.springframework.stereotype.Component;

@Component
public class RideMapper {
    public RideDto toDto(Ride entity) {
        if (entity == null) return null;
        return RideDto.builder().id(entity.getId()).title(entity.getTitle()).description(entity.getDescription())
                .date(entity.getDate()).location(entity.getLocation()).distanceKm(entity.getDistanceKm())
                .difficulty(entity.getDifficulty()).maxRiders(entity.getMaxRiders()).imageUrl(entity.getImageUrl())
                .signupCount(entity.getSignupCount()).createdAt(entity.getCreatedAt()).build();
    }
    public Ride toEntity(RideDto dto) {
        if (dto == null) return null;
        return Ride.builder().title(dto.getTitle()).description(dto.getDescription()).date(dto.getDate())
                .location(dto.getLocation()).distanceKm(dto.getDistanceKm()).difficulty(dto.getDifficulty())
                .maxRiders(dto.getMaxRiders()).imageUrl(dto.getImageUrl()).signupCount(dto.getSignupCount()).build();
    }
}