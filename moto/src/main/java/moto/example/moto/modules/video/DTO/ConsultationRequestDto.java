package moto.example.moto.modules.consultation.dto;

import moto.example.moto.modules.consultation.entity.ConsultationRequest;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConsultationRequestDto {

    private Long id;

    @NotBlank(message = "Имя обязательно")
    private String name;

    @NotBlank(message = "Email обязателен")
    @Email(message = "Некорректный email")
    private String email;

    private String phone;

    @NotNull(message = "Тема обязательна")
    private ConsultationRequest.Topic topic;

    @NotBlank(message = "Сообщение обязательно")
    private String message;

    private Long motorcycleId;

    private ConsultationRequest.Status status;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime processedAt;
}