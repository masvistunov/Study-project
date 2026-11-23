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
}