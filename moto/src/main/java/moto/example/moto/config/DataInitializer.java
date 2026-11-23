package moto.example.moto.config;

import moto.example.moto.modules.consultation.entity.ConsultationRequest;
import moto.example.moto.modules.consultation.repository.ConsultationRequestRepository;
import moto.example.moto.modules.motorcycle.entity.Motorcycle;
import moto.example.moto.modules.motorcycle.repository.MotorcycleRepository;
import moto.example.moto.modules.user.entity.User;
import moto.example.moto.modules.user.repository.UserRepository;
import moto.example.moto.modules.video.entity.Video;
import moto.example.moto.modules.video.repository.VideoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.Set;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final PasswordEncoder passwordEncoder;

    @Bean
    CommandLineRunner initDatabase(
            MotorcycleRepository motorcycleRepo,
            VideoRepository videoRepo,
            ConsultationRequestRepository consultationRepo,
            UserRepository userRepo
    ) {
        return args -> {
            // Создаем пользователей
            if (userRepo.count() == 0) {
                User admin = User.builder()
                        .name("Администратор")
                        .email("admin@moto.ru")
                        .password(passwordEncoder.encode("admin123"))
                        .role(User.Role.ADMIN)
                        .isEnabled(true)
                        .build();
                userRepo.save(admin);

                User user = User.builder()
                        .name("Иван Петров")
                        .email("user@moto.ru")
                        .password(passwordEncoder.encode("user123"))
                        .role(User.Role.USER)
                        .isEnabled(true)
                        .build();
                userRepo.save(user);
                System.out.println("Созданы тестовые пользователи: admin@moto.ru / user@moto.ru");
            }

            // Создаем мотоциклы
            if (motorcycleRepo.count() == 0) {
                Motorcycle honda = Motorcycle.builder()
                        .brand("Honda")
                        .model("CBR600RR")
                        .manufactureYear(2023)
                        .category(Motorcycle.Category.SPORT)
                        .engineCapacity(599)
                        .power(121)
                        .weight(194)
                        .fuelConsumption(new BigDecimal("6.5"))
                        .difficulty(Motorcycle.Difficulty.INTERMEDIATE)
                        .description("Спортивный мотоцикл для опытных райдеров")
                        .pros("Отличная управляемость, мощный двигатель")
                        .cons("Высокая стоимость обслуживания")
                        .priceNew(new BigDecimal("1250000"))
                        .priceUsedAvg(new BigDecimal("950000"))
                        .maintenanceCostYearly(new BigDecimal("80000"))
                        .isPopular(true)
                        .build();
                motorcycleRepo.save(honda);

                Motorcycle yamaha = Motorcycle.builder()
                        .brand("Yamaha")
                        .model("MT-07")
                        .manufactureYear(2024)
                        .category(Motorcycle.Category.NAKED)
                        .engineCapacity(689)
                        .power(73)
                        .weight(184)
                        .fuelConsumption(new BigDecimal("5.2"))
                        .difficulty(Motorcycle.Difficulty.BEGINNER)
                        .description("Идеальный мотоцикл для новичков")
                        .pros("Легкий в управлении, экономичный")
                        .cons("Маленький бак")
                        .priceNew(new BigDecimal("850000"))
                        .priceUsedAvg(new BigDecimal("700000"))
                        .maintenanceCostYearly(new BigDecimal("50000"))
                        .isPopular(true)
                        .isNew(true)
                        .build();
                motorcycleRepo.save(yamaha);

                Motorcycle kawasaki = Motorcycle.builder()
                        .brand("Kawasaki")
                        .model("Ninja 400")
                        .manufactureYear(2023)
                        .category(Motorcycle.Category.SPORT)
                        .engineCapacity(399)
                        .power(45)
                        .weight(168)
                        .fuelConsumption(new BigDecimal("4.8"))
                        .difficulty(Motorcycle.Difficulty.BEGINNER)
                        .description("Спортивный мотоцикл для начинающих")
                        .pros("Легкий, маневренный")
                        .cons("Мало мощности для трассы")
                        .priceNew(new BigDecimal("650000"))
                        .priceUsedAvg(new BigDecimal("550000"))
                        .maintenanceCostYearly(new BigDecimal("45000"))
                        .isNew(true)
                        .build();
                motorcycleRepo.save(kawasaki);

                System.out.println("Созданы тестовые мотоциклы: " + motorcycleRepo.count());
            }

            // Создаем видео
            if (videoRepo.count() == 0) {
                Motorcycle honda = motorcycleRepo.findAll().get(0);

                Video video1 = Video.builder()
                        .title("Замена масла Honda CBR600RR")
                        .description("Пошаговое руководство по замене масла")
                        .category(Video.Category.MAINTENANCE)
                        .youtubeUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")
                        .duration(600)
                        .motorcycles(Set.of(honda))
                        .isPublished(true)
                        .build();
                videoRepo.save(video1);

                Video video2 = Video.builder()
                        .title("Основы безопасной езды")
                        .description("Важные правила для новичков")
                        .category(Video.Category.SAFETY)
                        .youtubeUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")
                        .duration(900)
                        .isPublished(true)
                        .build();
                videoRepo.save(video2);

                System.out.println("Созданы тестовые видео: " + videoRepo.count());
            }

            // Создаем заявку на консультацию
            if (consultationRepo.count() == 0) {
                Motorcycle yamaha = motorcycleRepo.findAll().stream()
                        .filter(m -> m.getBrand().equals("Yamaha"))
                        .findFirst().orElse(null);

                ConsultationRequest request = ConsultationRequest.builder()
                        .name("Иван Иванов")
                        .email("ivan@example.com")
                        .phone("+7 (999) 999-99-99")
                        .topic(ConsultationRequest.Topic.SELECTION)
                        .message("Хочу выбрать первый мотоцикл, нужен совет")
                        .motorcycleInterest(yamaha)
                        .status(ConsultationRequest.Status.NEW)
                        .build();
                consultationRepo.save(request);
                System.out.println("Создана тестовая заявка на консультацию");
            }

            System.out.println("Инициализация тестовых данных завершена!");
        };
    }
}