package moto.example.moto.modules.motorcycle.repository;

import moto.example.moto.modules.motorcycle.entity.Motorcycle;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface MotorcycleRepository extends JpaRepository<Motorcycle, Long> {

    Page<Motorcycle> findByCategory(Motorcycle.Category category, Pageable pageable);

    Page<Motorcycle> findByDifficulty(Motorcycle.Difficulty difficulty, Pageable pageable);

    Page<Motorcycle> findByBrandContainingIgnoreCaseOrModelContainingIgnoreCase(
            String brand, String model, Pageable pageable
    );

    List<Motorcycle> findByIsPopularTrue();

    List<Motorcycle> findByIsNewTrue();

    @Query("SELECT m FROM Motorcycle m WHERE " +
            "(:category IS NULL OR m.category = :category) AND " +
            "(:difficulty IS NULL OR m.difficulty = :difficulty) AND " +
            "(:minEngine IS NULL OR m.engineCapacity >= :minEngine) AND " +
            "(:maxEngine IS NULL OR m.engineCapacity <= :maxEngine) AND " +
            "(:minYear IS NULL OR m.manufactureYear >= :minYear) AND " +
            "(:maxYear IS NULL OR m.manufactureYear <= :maxYear) AND " +
            "(:maxPrice IS NULL OR m.priceUsedAvg <= :maxPrice)")
    Page<Motorcycle> findByFilters(
            @Param("category") Motorcycle.Category category,
            @Param("difficulty") Motorcycle.Difficulty difficulty,
            @Param("minEngine") Integer minEngine,
            @Param("maxEngine") Integer maxEngine,
            @Param("minYear") Integer minYear,
            @Param("maxYear") Integer maxYear,
            @Param("maxPrice") BigDecimal maxPrice,
            Pageable pageable
    );
}