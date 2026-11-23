package moto.example.moto.modules.video.repository;

import moto.example.moto.modules.video.entity.Video;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VideoRepository extends JpaRepository<Video, Long> {

    Page<Video> findByCategory(Video.Category category, Pageable pageable);

    List<Video> findByIsPublishedTrue();

    @Query("SELECT v FROM Video v JOIN v.motorcycles m WHERE m.id = :motorcycleId AND v.isPublished = true")
    List<Video> findByMotorcycleId(@Param("motorcycleId") Long motorcycleId);
}