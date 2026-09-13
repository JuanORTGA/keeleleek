import React, { useEffect } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import MainContent from './components/layout/MainContent';
import RightPanel from './components/layout/RightPanel';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import LessonView from './pages/LessonView';
import ExamView from './pages/ExamView';
import Blog from './pages/Blog';
import BlogPostPage from './pages/BlogPostPage';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import { useAuth } from './hooks/useAuth';
import { useThemeStore } from './stores/useThemeStore';

// Admin Imports
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminModulos from './pages/admin/AdminModulos';
import AdminBlog from './pages/admin/AdminBlog';
import AdminLessonsList from './pages/admin/AdminLessonsList';
import AdminLessonEditor from './pages/admin/AdminLessonEditor';
import AdminVocabulary from './pages/admin/AdminVocabulary';
import AdminEjercicios from './pages/admin/AdminEjercicios';
import AdminExamenes from './pages/admin/AdminExamenes';
import AdminLogin from './pages/admin/AdminLogin';

// Student App Protected Layout Component - Requires Login
const StudentAppLayout = () => {
  const { user, authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center font-sans">
        <div className="w-10 h-10 rounded-full border-4 border-[#0072CE]/20 border-t-[#0072CE] animate-spin mb-4"></div>
        <span className="text-slate-500 text-xs font-mono font-bold tracking-wider">Cargando Keeleleek...</span>
      </div>
    );
  }

  // Si no ha iniciado sesión, exigir el login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-800 font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header />
        <MainContent>
          <Outlet />
        </MainContent>
      </div>
      <RightPanel />
    </div>
  );
};

// Admin Route Component
const AdminRoute = ({ children }) => {
  const { user, authLoading } = useAuth();
  
  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-[#0072CE]/20 border-t-[#0072CE] animate-spin"></div>
      </div>
    );
  }
  
  if (!user) return <Navigate to="/admin/login" replace />;
  
  if (user.email !== 'juanchoortega2020@gmail.com') {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

export const App = () => {
  const { initTheme } = useThemeStore();

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <Routes>
      {/* 1. Página de Aterrizaje Principal (Siempre accesible en /) */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* 2. Revista Cultural / Blog */}
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPostPage />} />

      {/* 3. Rutas de Administrador */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="modulos" element={<AdminModulos />} />
        <Route path="blog" element={<AdminBlog />} />
        <Route path="lecciones" element={<AdminLessonsList />} />
        <Route path="lecciones/:id" element={<AdminLessonEditor />} />
        <Route path="vocabulario" element={<AdminVocabulary />} />
        <Route path="ejercicios" element={<AdminEjercicios />} />
        <Route path="examenes" element={<AdminExamenes />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>

      {/* 4. Plataforma Protegida del Estudiante (Requiere Login) */}
      <Route element={<StudentAppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/leccion/:lessonId" element={<LessonView />} />
        <Route path="/examen/:moduleId" element={<ExamView />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* 5. 404 Fallback */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
