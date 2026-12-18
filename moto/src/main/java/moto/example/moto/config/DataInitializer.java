package moto.example.moto.config;

import moto.example.moto.modules.consultation.entity.ConsultationRequest;
import moto.example.moto.modules.consultation.repository.ConsultationRequestRepository;
import moto.example.moto.modules.motorcycle.entity.Motorcycle;
import moto.example.moto.modules.motorcycle.repository.MotorcycleRepository;
import moto.example.moto.modules.post.entity.Post;
import moto.example.moto.modules.post.repository.PostRepository;
import moto.example.moto.modules.ride.entity.Ride;
import moto.example.moto.modules.ride.repository.RideRepository;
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
import java.time.LocalDate;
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
            UserRepository userRepo,
            RideRepository rideRepo,
            PostRepository postRepo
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
                motorcycleRepo.save(Motorcycle.builder()
                        .brand("Honda")
                        .model("CBR600RR")
                        .manufactureYear(2023)
                        .category(Motorcycle.Category.SPORT)
                        .engineCapacity(599)
                        .power(121)
                        .weight(194)
                        .fuelConsumption(new BigDecimal("6.5"))
                        .difficulty(Motorcycle.Difficulty.INTERMEDIATE)
                        .description("Спортивный мотоцикл для опытных райдеров. Отличная управляемость и мощный двигатель.")
                        .pros("Отличная управляемость, мощный двигатель, аэродинамика")
                        .cons("Высокая стоимость обслуживания, жесткая подвеска")
                        .priceNew(new BigDecimal("1250000"))
                        .priceUsedAvg(new BigDecimal("950000"))
                        .maintenanceCostYearly(new BigDecimal("80000"))
                        .image("https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800")
                        .isPopular(true)
                        .build());

                motorcycleRepo.save(Motorcycle.builder()
                        .brand("Yamaha")
                        .model("MT-07")
                        .manufactureYear(2024)
                        .category(Motorcycle.Category.NAKED)
                        .engineCapacity(689)
                        .power(73)
                        .weight(184)
                        .fuelConsumption(new BigDecimal("5.2"))
                        .difficulty(Motorcycle.Difficulty.BEGINNER)
                        .description("Идеальный мотоцикл для новичков. Легкий в управлении и экономичный.")
                        .pros("Легкий в управлении, экономичный, доступная цена")
                        .cons("Маленький бак, слабая ветрозащита")
                        .priceNew(new BigDecimal("850000"))
                        .priceUsedAvg(new BigDecimal("700000"))
                        .maintenanceCostYearly(new BigDecimal("50000"))
                        .image("https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=800")
                        .isPopular(true)
                        .isNew(true)
                        .build());

                motorcycleRepo.save(Motorcycle.builder()
                        .brand("Kawasaki")
                        .model("Ninja 400")
                        .manufactureYear(2023)
                        .category(Motorcycle.Category.SPORT)
                        .engineCapacity(399)
                        .power(45)
                        .weight(168)
                        .fuelConsumption(new BigDecimal("4.8"))
                        .difficulty(Motorcycle.Difficulty.BEGINNER)
                        .description("Спортивный мотоцикл для начинающих. Легкий и маневренный.")
                        .pros("Легкий, маневренный, хорошая цена")
                        .cons("Мало мощности для трассы")
                        .priceNew(new BigDecimal("650000"))
                        .priceUsedAvg(new BigDecimal("550000"))
                        .maintenanceCostYearly(new BigDecimal("45000"))
                        .image("https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800")
                        .isNew(true)
                        .build());

                System.out.println("✅ Созданы тестовые мотоциклы: " + motorcycleRepo.count());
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

            // Создаем поездки (Rides)
            if (rideRepo.count() == 0) {
                rideRepo.save(Ride.builder()
                        .title("Утренний заезд по набережной")
                        .description("Спокойная поездка для всех уровней подготовки. Кофе и общение гарантированы.")
                        .date(LocalDate.now().plusDays(3))
                        .location("Центральная площадь, Москва")
                        .distanceKm(45)
                        .difficulty(Ride.Difficulty.EASY)
                        .maxRiders(15)
                        .imageUrl("https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800")
                        .signupCount(8)
                        .build());

                rideRepo.save(Ride.builder()
                        .title("Горный серпантин: вызов для опытных")
                        .description("Маршрут для продвинутых райдеров. Требуется хорошая экипировка и опыт.")
                        .date(LocalDate.now().plusDays(10))
                        .location("Красная Поляна, Сочи")
                        .distanceKm(120)
                        .difficulty(Ride.Difficulty.ADVANCED)
                        .maxRiders(8)
                        .imageUrl("https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=800")
                        .signupCount(5)
                        .build());

                rideRepo.save(Ride.builder()
                        .title("Ночной заезд по МКАД")
                        .description("Классический ночной заезд для всех уровней. Скорость и адреналин!")
                        .date(LocalDate.now().plusDays(5))
                        .location("Москва, МКАД")
                        .distanceKm(109)
                        .difficulty(Ride.Difficulty.INTERMEDIATE)
                        .maxRiders(20)
                        .imageUrl("https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800")
                        .signupCount(12)
                        .build());

                System.out.println("✅ Созданы тестовые поездки: " + rideRepo.count());

            }

            // Создаем посты сообщества (Posts)
            if (postRepo.count() == 0) {
                postRepo.save(Post.builder()
                        .authorName("Алексей Моторов")
                        .authorHandle("@alex_moto")
                        .authorAvatar("https://i.pravatar.cc/150?img=11")
                        .content("Наконец-то забрал своего нового зверя! Yamaha MT-07 2024. Ощущения просто космос, управляемость на высоте. Кто что думает про стоковый выхлоп?")
                        .imageUrl("https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800")
                        .bike("Yamaha MT-07")
                        .location("Санкт-Петербург")
                        .likes(42)
                        .build());

                postRepo.save(Post.builder()
                        .authorName("Мария Ветер")
                        .authorHandle("@maria_rides")
                        .authorAvatar("https://i.pravatar.cc/150?img=5")
                        .content("Сегодняшний заезд на закат был великолепен! Делюсь фото с вчерашней поездки. Девчонки, не бойтесь начинать, это лучшая свобода!")
                        .imageUrl("https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=800")
                        .bike("Honda CBR600RR")
                        .location("Москва")
                        .likes(128)
                        .build());
                System.out.println("✅ Созданы тестовые посты: " + postRepo.count());
            }


            System.out.println("Инициализация тестовых данных завершена!");
        };
    }
}