import { Routes, Route, Link, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import { CatalogPage } from "./routes/CatalogPage";
import { RidesPage } from "./routes/RidesPage";
import { VideosPage } from "./routes/VideosPage";
import { CommunityPage } from "./routes/CommunityPage";
import { ConsultationPage } from "./routes/ConsultationPage";
import { LoginPage } from "./routes/LoginPage";
import { MarketplacePage } from "./routes/MarketplacePage";
import { CalculatorPage } from "./routes/CalculatorPage";
import { AffiliatesPage } from "./routes/AffiliatesPage";
import { SubscriptionsPage } from "./routes/SubscriptionsPage";
import { AdminMotorcyclesPage } from "./routes/admin/AdminMotorcyclesPage";
import { AdminRidesPage } from "./routes/admin/AdminRidesPage";
import { AdminVideosPage } from "./routes/admin/AdminVideosPage";

import { authService } from "./services/authService";

function ProtectedRoute({
  children,
  adminOnly = false,
}: {
  children: React.ReactNode;
  adminOnly?: boolean;
}) {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  if (adminOnly && !authService.isAdmin()) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

function HomePage() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl font-bold text-white mb-4">
        Добро пожаловать в MotoHub
      </h1>
      <p className="text-gray-400 mb-8">
        Сообщество мотоциклистов: каталог, видеоуроки, поездки и консультации
      </p>
      <div className="flex justify-center gap-4 flex-wrap">
        <Link to="/catalog" className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg transition">
          Каталог мотоциклов
        </Link>
        <Link to="/rides" className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition">
          Поездки
        </Link>
        <Link to="/videos" className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition">
          Видеоуроки
        </Link>
        <Link to="/community" className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition">
          Сообщество
        </Link>
        <Link to="/consultation" className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition">
          Консультации
        </Link>
        <Link to="/marketplace" className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition">
          Барахолка
        </Link>
        <Link to="/calculator" className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition">
          Калькулятор
        </Link>
        <Link to="/affiliates" className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition">
          Партнеры
        </Link>
        <Link to="/subscriptions" className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition">
          Подписка
        </Link>
      </div>
    </div>
  );
}

function AppHeader() {
  const [user, setUser] = useState(authService.getCurrentUser());

  useEffect(() => {
    const interval = setInterval(() => {
      setUser(authService.getCurrentUser());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-orange-500 font-bold text-xl">
          MotoHub
        </Link>

        <div className="flex items-center gap-4 flex-wrap">
          <Link to="/" className="text-white hover:text-orange-500 transition text-sm">Главная</Link>
          <Link to="/catalog" className="text-white hover:text-orange-500 transition text-sm">Каталог</Link>
          <Link to="/rides" className="text-white hover:text-orange-500 transition text-sm">Поездки</Link>
          <Link to="/videos" className="text-white hover:text-orange-500 transition text-sm">Видео</Link>
          <Link to="/community" className="text-white hover:text-orange-500 transition text-sm">Сообщество</Link>
          <Link to="/marketplace" className="text-white hover:text-orange-500 transition text-sm">Барахолка</Link>
          <Link to="/calculator" className="text-white hover:text-orange-500 transition text-sm">Калькулятор</Link>
          <Link to="/affiliates" className="text-white hover:text-orange-500 transition text-sm">Партнеры</Link>
          <Link to="/subscriptions" className="text-white hover:text-orange-500 transition text-sm">Подписка</Link>

          {user?.role === "ADMIN" && (
            <>
              <div className="h-6 w-px bg-gray-700"></div>
              <Link to="/admin/motorcycles" className="text-orange-400 hover:text-orange-300 transition text-sm">
                Каталог
              </Link>
              <Link to="/admin/rides" className="text-orange-400 hover:text-orange-300 transition text-sm">
                Поездки
              </Link>
              <Link to="/admin/videos" className="text-orange-400 hover:text-orange-300 transition text-sm">
                Видео
              </Link>
            </>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-gray-400 text-sm">
                {user.email}
                {user.role === "ADMIN" && (
                  <span className="ml-2 bg-orange-600 text-white text-xs px-2 py-0.5 rounded">
                    ADMIN
                  </span>
                )}
              </span>
              <button
                onClick={handleLogout}
                className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm"
              >
                Выйти
              </button>
            </div>
          ) : (
            <Link to="/login" className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition text-sm">
              Войти
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

function AppFooter() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-6 mt-8">
      <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
        2026 MotoHub. Учебный проект.
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <AppHeader />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/rides" element={<RidesPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/consultation" element={<ConsultationPage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/affiliates" element={<AffiliatesPage />} />
          <Route path="/subscriptions" element={<SubscriptionsPage />} />
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/admin/motorcycles"
            element={
              <ProtectedRoute adminOnly>
                <AdminMotorcyclesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/rides"
            element={
              <ProtectedRoute adminOnly>
                <AdminRidesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/videos"
            element={
              <ProtectedRoute adminOnly>
                <AdminVideosPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={
              <div className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-6xl font-bold text-orange-500 mb-4">404</h1>
                <p className="text-gray-400 mb-8">Страница не найдена</p>
                <Link to="/" className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg">
                  На главную
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      <AppFooter />
    </div>
  );
}

export default App;