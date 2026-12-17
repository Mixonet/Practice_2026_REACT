import { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { CursorTrail } from './components/CursorTrail';
import { PrivateRoute } from './components/PrivateRoute';
import { BonusPage } from './pages/BonusPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectPage } from './pages/ProjectPage';
import { useAuthStore } from './store/authStore';

export default function App() {
  const loadUser = useAuthStore((state) => state.loadUser);

  useEffect(() => {
    void loadUser();
  }, [loadUser]);

  return (
    <>
      <CursorTrail />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/bonus"
          element={
            <PrivateRoute>
              <BonusPage />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}