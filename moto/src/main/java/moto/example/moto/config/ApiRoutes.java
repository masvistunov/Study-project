package moto.example.moto.config;

public final class ApiRoutes {

    private ApiRoutes() {}

    public static final String API_V1 = "/api/v1";

    // === Мотоциклы ===
    public static final class Motorcycles {
        private Motorcycles() {}
        public static final String BASE = API_V1 + "/motorcycles";
        public static final String BY_ID = BASE + "/{id}";
        public static final String POPULAR = BASE + "/popular";
        public static final String NEW = BASE + "/new";
    }

    // === Видео ===
    public static final class Videos {
        private Videos() {}
        public static final String BASE = API_V1 + "/videos";
        public static final String BY_ID = BASE + "/{id}";
        public static final String BY_MOTORCYCLE = BASE + "/motorcycle/{motorcycleId}";
        public static final String BY_CATEGORY = BASE + "/category/{category}";
    }

    // === Консультации ===
    public static final class Consultations {
        private Consultations() {}
        public static final String BASE = API_V1 + "/consultations";
        public static final String BY_ID = BASE + "/{id}";
        public static final String MY = BASE + "/my";
    }

    // === Auth ===
    public static final class Auth {
        private Auth() {}
        public static final String BASE = API_V1 + "/auth";
        public static final String REGISTER = BASE + "/register";
        public static final String LOGIN = BASE + "/login";
        public static final String ME = BASE + "/me";
    }

    public static final class Rides {
        private Rides() {}
        public static final String BASE = API_V1 + "/rides";
        public static final String BY_ID = BASE + "/{id}";
        public static final String SIGNUP = BASE + "/{id}/signup";
    }

    // === Модуль: Сообщество (Posts) ===
    public static final class Posts {
        private Posts() {}
        public static final String BASE = API_V1 + "/posts";
        public static final String BY_ID = BASE + "/{id}";
        public static final String LIKE = BASE + "/{id}/like";
    }
    // === Модуль: Партнёрская программа ===
    public static final class Affiliates {
        private Affiliates() {}
        public static final String BASE = API_V1 + "/affiliates";
        public static final String BY_MOTORCYCLE = BASE + "/motorcycle/{motorcycleId}";
        public static final String BY_CATEGORY = BASE + "/category/{category}";
    }

    // === Модуль: Подписки ===
    public static final class Subscriptions {
        private Subscriptions() {}
        public static final String BASE = API_V1 + "/subscriptions";
        public static final String BY_USER = BASE + "/user/{userId}";
        public static final String SUBSCRIBE = BASE + "/user/{userId}/tier/{tier}";
    }

    // === Модуль: Барахолка ===
    public static final class Marketplace {
        private Marketplace() {}
        public static final String BASE = API_V1 + "/marketplace";
        public static final String BOOSTED = BASE + "/boosted";
        public static final String BY_ID = BASE + "/{id}";
        public static final String BOOST = BASE + "/{id}/boost";
    }

    // === Модуль: Калькулятор ===
    public static final class Calculator {
        private Calculator() {}
        public static final String BASE = API_V1 + "/calculator";
        public static final String OWNERSHIP = BASE + "/ownership";
    }
}