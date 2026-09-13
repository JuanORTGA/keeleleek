import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Shield, Mail, Lock, Eye, EyeOff, AlertTriangle, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const loginBgImg = "/src/assets/images/login-tech-bg.jpeg";

export const AdminLogin = () => {
  const navigate = useNavigate();
  const { login, logout, user } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // If already logged in as admin, redirect to admin dashboard
  useEffect(() => {
    if (user) {
      if (user.email === 'juanchoortega2020@gmail.com') {
        navigate('/admin');
      } else {
        // If logged in as normal student, logout so they can login as admin
        logout();
      }
    }
  }, [user, navigate, logout]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      if (email.trim() !== 'juanchoortega2020@gmail.com') {
        setErrorMsg('Acceso Denegado: Esta cuenta no posee permisos de administrador.');
        setLoading(false);
        return;
      }

      await login(email.trim(), password);
      navigate('/admin');
    } catch (err) {
      setErrorMsg('Error de autenticación: ' + (err.message || 'Credenciales inválidas.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#1E293B] font-sans relative overflow-hidden text-slate-100">

      {/* Visual Column */}
      <div className="hidden md:flex md:w-1/2 bg-slate-900 relative overflow-hidden flex-col justify-between p-8 sm:p-10 text-white">
        <img
          src={loginBgImg}
          alt="Estonia Tech"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-40"
        />

        <div className="relative z-10 self-start px-4 py-2 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-2.5 select-none shadow-md">
          <img src="/images/logo.png" alt="Keeleleek Logo" className="h-7 w-auto object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
          <div className="flex items-center gap-2">
            <span className="font-extrabold tracking-widest text-white text-xs font-sans">KEELELEEK</span>
            <span className="text-[7.5px] px-1.5 py-0.5 bg-[#0072CE] rounded font-bold uppercase tracking-wider font-mono">ADMIN</span>
          </div>
        </div>

        <div className="relative z-10 space-y-2 max-w-xs text-left p-5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg">
          <Shield className="text-[#0072CE] w-6 h-6 mb-1" />
          <h3 className="text-sm font-bold text-white font-sans">Portal de Gestión de Contenidos</h3>
          <p className="text-[11.5px] font-normal text-slate-350 leading-relaxed font-sans italic">
            Área de administración estricta para la edición de módulos, lecciones, vocabulario, ejercicios interactivos y exámenes.
          </p>
        </div>
      </div>

      {/* Form Column */}
      <div className="w-full md:w-1/2 min-h-screen flex items-center justify-center p-4 sm:p-8 relative bg-[#0B0F19]">

        {/* Back button */}
        <Link
          to="/"
          className="absolute top-5 right-5 z-20 flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 rounded-full font-sans text-[11px] font-bold text-slate-300 hover:text-white shadow-2xs hover:shadow-xs transition-all group backdrop-blur-sm"
        >
          <ArrowLeft size={11} className="group-hover:-translate-x-0.5 transition-transform" /> Volver a Inicio
        </Link>

        {/* Ambient Blur Gradients */}
        <div className="absolute top-1/4 left-1/4 w-60 h-60 bg-[#0072CE]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[390px] z-10 my-auto"
        >
          <Card className="bg-slate-900 border border-slate-800 p-6 sm:p-7 shadow-xl rounded-[28px] relative overflow-hidden">
            {/* Top flag accent */}
            <div className="absolute top-0 left-0 right-0 h-1 flex">
              <div className="flex-1 bg-[#0072CE]"></div>
              <div className="flex-1 bg-black"></div>
              <div className="flex-1 bg-[#CCE7EB]"></div>
            </div>

            <div className="mb-4 text-center flex flex-col items-center border-b border-slate-800/80 pb-3 pt-1">
              <div className="w-9 h-9 bg-[#0072CE]/10 text-[#0072CE] rounded-full flex items-center justify-center mb-2">
                <Shield size={18} />
              </div>
              <h2 className="text-lg sm:text-xl font-bold font-sans text-white tracking-tight uppercase">
                Acceso Administrativo
              </h2>
              <p className="text-[8.5px] font-mono text-slate-400 mt-1 uppercase tracking-widest font-bold">
                Solo Personal Autorizado
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="space-y-1 text-left">
                <label className="font-sans text-[11px] font-bold text-slate-400 block ml-1 uppercase tracking-wider">
                  Correo de Administrador
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-[#0072CE] transition-colors">
                    <Mail size={15} />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="juanchoortega2020@gmail.com"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-950 border border-slate-800 focus:border-[#0072CE] rounded-xl font-sans text-xs text-white placeholder-slate-600 outline-none focus:ring-3 focus:ring-[#0072CE]/10 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1 text-left">
                <label className="font-sans text-[11px] font-bold text-slate-400 block ml-1 uppercase tracking-wider">
                  Contraseña
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-[#0072CE] transition-colors">
                    <Lock size={15} />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-950 border border-slate-800 focus:border-[#0072CE] rounded-xl font-sans text-xs text-white placeholder-slate-600 outline-none focus:ring-3 focus:ring-[#0072CE]/10 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-350 focus:outline-none"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="text-red-400 font-sans text-xs text-center border border-red-500/20 bg-red-500/5 p-2.5 rounded-xl flex items-center justify-center gap-1.5">
                  <AlertTriangle size={13} className="flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                disabled={loading}
                className="w-full font-sans mt-1 py-3 rounded-xl text-xs font-bold uppercase tracking-wider shadow-xs hover:shadow transition-all bg-[#0072CE] hover:bg-[#005ba4]"
              >
                {loading ? 'AUTENTICANDO...' : 'INICIAR SESIÓN ADMIN'}
              </Button>
            </form>

            <div className="mt-4 pt-3 border-t border-slate-800/80 text-center">
              <Link to="/login" className="text-[11px] text-slate-400 hover:text-white transition-colors font-sans">
                ¿Eres un estudiante? Iniciar sesión normal aquí
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>

    </div>
  );
};

export default AdminLogin;
