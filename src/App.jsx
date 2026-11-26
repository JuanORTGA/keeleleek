import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import MainContent from './components/layout/MainContent';
import RightPanel from './components/layout/RightPanel';
import ProtectedRoute from './components/ProtectedRoute';
import { useThemeStore } from './stores/useThemeStore';
import { isSupabaseConfigured } from './lib/supabase';
import { ShieldAlert, Loader2 } from 'lucide-react';

// Wrapper con reintento automático para importaciones dinámicas resilientes
const lazyWithRetry = (componentImport) =>
  lazy(async () => {
    try {
      return await componentImport();
    } catch (error) {
      console.warn('Reintentando carga dinámica del módulo...', error);
      await new Promise((resolve) => setTimeout(resolve, 400));
      try {
        return await componentImport();
      } catch (retryError) {
        if (typeof window !== 'undefined') {
          const key = 'chunk_reload_' + window.location.pathname;
          if (!window.sessionStorage.getItem(key)) {
            window.sessionStorage.setItem(key, 'true');
            window.location.reload();
            return;
          }
        }
        throw retryError;
      }
    }
  });

// Code Splitting (React.lazy con retry) para Vistas Principales y de Autenticación
const LandingPage = lazyWithRetry(() => import('./pages/LandingPage'));
const Login = lazyWithRetry(() => import('./pages/Login'));
const Register = lazyWithRetry(() => import('./pages/Register'));
const Dashboard = lazyWithRetry(() => import('./pages/Dashboard'));
const NotFound = lazyWithRetry(() => import('./pages/NotFound'));
const LessonView = lazyWithRetry(() => import('./pages/LessonView'));
const ExamView = lazyWithRetry(() => import('./pages/ExamView'));
const Blog = lazyWithRetry(() => import('./pages/Blog'));
const BlogPostPage = lazyWithRetry(() => import('./pages/BlogPostPage'));
const Profile = lazyWithRetry(() => import('./pages/Profile'));
const RutaView = lazyWithRetry(() => import('./pages/RutaView'));
const GramaticaView = lazyWithRetry(() => import('./pages/GramaticaView'));
const CasoDetalleView = lazyWithRetry(() => import('./pages/CasoDetalleView'));
const CuadernoView = lazyWithRetry(() => import('./pages/CuadernoView'));
const VocabularioView = lazyWithRetry(() => import('./pages/VocabularioView'));
const ItEstonioView = lazyWithRetry(() => import('./pages/ItEstonioView'));
const PracticaView = lazyWithRetry(() => import('./pages/PracticaView'));
const SituacionesView = lazyWithRetry(() => import('./pages/SituacionesView'));
const TraductorView = lazyWithRetry(() => import('./pages/TraductorView'));

// Code Splitting (React.lazy con retry) para todo el Panel Administrativo
const AdminLayout = lazyWithRetry(() => import('./components/admin/AdminLayout'));
const AdminDashboard = lazyWithRetry(() => import('./pages/admin/AdminDashboard'));
const AdminModulos = lazyWithRetry(() => import('./pages/admin/AdminModulos'));
const AdminBlog = lazyWithRetry(() => import('./pages/admin/AdminBlog'));
const AdminLessonsList = lazyWithRetry(() => import('./pages/admin/AdminLessonsList'));
const AdminLessonEditor = lazyWithRetry(() => import('./pages/admin/AdminLessonEditor'));
const AdminVocabulary = lazyWithRetry(() => import('./pages/admin/AdminVocabulary'));
const AdminGramatica = lazyWithRetry(() => import('./pages/admin/AdminGramatica'));
const AdminEjercicios = lazyWithRetry(() => import('./pages/admin/AdminEjercicios'));
const AdminCuadernos = lazyWithRetry(() => import('./pages/admin/AdminCuadernos'));
const AdminExamenes = lazyWithRetry(() => import('./pages/admin/AdminExamenes'));
const AdminMinigames = lazyWithRetry(() => import('./pages/admin/AdminMinigames'));
const AdminSituaciones = lazyWithRetry(() => import('./pages/admin/AdminSituaciones'));
const AdminItEstonio = lazyWithRetry(() => import('./pages/admin/AdminItEstonio'));
const AdminDailyContent = lazyWithRetry(() => import('./pages/admin/AdminDailyContent'));

const SuspenseFallback = () => (
  <div className="min-h-[50vh] flex flex-col items-center justify-center p-8 font-sans">
    <Loader2 className="w-8 h-8 text-[#0072CE] animate-spin mb-3" strokeWidth={1.5} />
    <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">
      Cargando componente...
    </span>
  </div>
);

// Layout Universal de Aprendizaje con Riel Estático Izquierdo en Todos los Módulos
const StudentAppLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-white text-[#111111] font-sans">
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

const SupabaseConfigRequired = () => (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
    <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4">
      <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto border border-rose-200">
        <ShieldAlert size={24} strokeWidth={1.5} />
      </div>
      <h1 className="text-xl font-black text-[#002848] tracking-tight uppercase">
        Configuración de Supabase Requerida
      </h1>
      <p className="text-sm text-slate-600 leading-relaxed">
        Keeleleek funciona exclusivamente conectado a PostgreSQL a través de Supabase (modo demo desactivado permanentemente).
      </p>
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left font-mono text-xs text-slate-700 space-y-2">
        <p className="font-bold text-slate-900 font-sans">Configura tu archivo .env:</p>
        <div className="bg-white p-2 rounded border border-slate-200 break-all select-all">
          VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
        </div>
        <div className="bg-white p-2 rounded border border-slate-200 break-all select-all">
          VITE_SUPABASE_ANON_KEY=tu-anon-key-de-supabase
        </div>
      </div>
      <p className="text-xs text-slate-400">
        Una vez configuradas las variables, reinicia el servidor de desarrollo de Vite.
      </p>
    </div>
  </div>
);

export const App = () => {
  const { initTheme } = useThemeStore();

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  if (!isSupabaseConfigured) {
    return <SupabaseConfigRequired />;
  }

  return (
    <Suspense fallback={<SuspenseFallback />}>
      <Routes>
        {/* 1. Página de Aterrizaje Principal y Autenticación */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 2. Rutas de Administrador (Protegidas y Lazy-Loaded) */}
        <Route path="/admin" element={<ProtectedRoute requireAdmin={true}><AdminLayout /></ProtectedRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="modulos" element={<AdminModulos />} />
          <Route path="blog" element={<AdminBlog />} />
          <Route path="lecciones" element={<AdminLessonsList />} />
          <Route path="lecciones/:id" element={<AdminLessonEditor />} />
          <Route path="gramatica" element={<AdminGramatica />} />
          <Route path="cuadernos" element={<AdminCuadernos />} />
          <Route path="situaciones" element={<AdminSituaciones />} />
          <Route path="it-estonio" element={<AdminItEstonio />} />
          <Route path="vocabulario" element={<AdminVocabulary />} />
          <Route path="ejercicios" element={<AdminEjercicios />} />
          <Route path="minijuegos" element={<AdminMinigames />} />
          <Route path="examenes" element={<AdminExamenes />} />
          <Route path="contenido-diario" element={<AdminDailyContent />} />
          <Route path="pines" element={<Navigate to="/admin/contenido-diario" replace />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>

        {/* 3. Todos los Módulos del Estudiante protegidos con ProtectedRoute y Lazy-Loaded */}
        <Route element={<ProtectedRoute><StudentAppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/ruta" element={<RutaView />} />
          <Route path="/gramatica" element={<GramaticaView />} />
          <Route path="/gramatica/caso/:slug" element={<CasoDetalleView />} />
          <Route path="/cuaderno" element={<CuadernoView />} />
          <Route path="/vocabulario" element={<VocabularioView />} />
          <Route path="/it-estonio" element={<ItEstonioView />} />
          <Route path="/practica" element={<PracticaView />} />
          <Route path="/situaciones" element={<SituacionesView />} />
          <Route path="/traductor" element={<TraductorView />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/leccion/:lessonId" element={<LessonView />} />
          <Route path="/examen/:moduleId" element={<ExamView />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* 4. 404 Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default App;
