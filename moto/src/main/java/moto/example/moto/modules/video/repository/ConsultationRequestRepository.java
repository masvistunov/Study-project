package moto.example.moto.modules.consultation.repository;

import moto.example.moto.modules.consultation.entity.ConsultationRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ConsultationRequestRepository extends JpaRepository<ConsultationRequest, Long> {

    Page<ConsultationRequest> findByStatus(ConsultationRequest.Status status, Pageable pageable);

    List<ConsultationRequest> findByEmail(String email);

    long countByStatus(ConsultationRequest.Status status);
}