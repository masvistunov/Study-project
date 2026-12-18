package moto.example.moto.modules.ride.service;
import moto.example.moto.exception.ResourceNotFoundException;
import moto.example.moto.modules.ride.dto.RideDto;
import moto.example.moto.modules.ride.entity.Ride;
import moto.example.moto.modules.ride.mapper.RideMapper;
import moto.example.moto.modules.ride.repository.RideRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor @Transactional(readOnly = true)
public class RideService {
    private final RideRepository repository;
    private final RideMapper mapper;

    public List<RideDto> findAll() { return repository.findByOrderByDateAsc().stream().map(mapper::toDto).toList(); }
    public RideDto findById(Long id) { return mapper.toDto(repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Ride not found"))); }

    @Transactional
    public RideDto create(RideDto dto) { return mapper.toDto(repository.save(mapper.toEntity(dto))); }

    @Transactional
    public RideDto incrementSignup(Long id) {
        Ride ride = repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Ride not found"));
        ride.setSignupCount(ride.getSignupCount() + 1);
        return mapper.toDto(repository.save(ride));
    }
}