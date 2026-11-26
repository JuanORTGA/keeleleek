import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { ShieldCheck, ArrowLeft, Mail, Lock, User } from 'lucide-react';
import { motion } from 'framer-motion';

const registerBgImg = "/src/assets/images/login-tech-bg.jpeg";

export const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccess(false);

    if (!username.trim() || username.trim().length < 3) {
      setErrorMsg('El nombre de usuario debe tener al menos 3 caracteres.');
      return;
    }

    if (!email || !email.includes('@')) {
      setErrorMsg('Por favor ingresa un correo electrónico válido.');
      return;
    }

    if (password.length < 8) {
      setErrorMsg('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    setLoading(true);

    try {
      await register(email.trim(), password, username.trim());
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setErrorMsg('Error de registro: ' + (err.message || 'Error desconocido.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#EAF7F8] font-sans relative overflow-hidden text-slate-800">

      {/* Left Column: Estonia Visual Identity (Hidden on mobile) */}
      <div className="hidden md:flex md:w-1/2 bg-slate-900 relative overflow-hidden flex-col justify-between p-8 sm:p-10 text-white">
        <img
          src={registerBgImg}
          alt="Estonia Tech"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-85"
        />
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Brand / Logo (Header) */}
        <div className="relative z-10 self-start px-4 py-2 bg-[#002244]/80 backdrop-blur-md border border-white/15 rounded-full flex items-center gap-2.5 select-none shadow-md">
          <img src="/images/logo.png" alt="Keeleleek Logo" className="h-7 w-auto object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
          <div className="flex flex-col text-left">
            <span className="font-extrabold tracking-widest text-white text-xs font-sans leading-none">KEELELEEK</span>
            <span className="text-[7.5px] text-[#0072CE] font-bold uppercase tracking-widest font-mono mt-0.5">ESTONIA</span>
          </div>
        </div>

        {/* Motivational Quote (Footer) */}
        <div className="relative z-10 space-y-2 max-w-xs text-left p-5 bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xs border border-slate-200/70">
          <span className="text-[#0072CE] font-serif text-2xl font-black block leading-none">“</span>
          <p className="text-[11.5px] font-normal text-slate-200 leading-relaxed font-sans -mt-1.5">
            Aprende el idioma de la nación más digital y tecnológica de toda Europa.
          </p>
          <div className="pt-1 flex items-center gap-1.5">
            <ShieldCheck size={13} strokeWidth={1.5} className="text-[#0072CE] shrink-0" />
            <span className="text-[8.5px] uppercase font-mono tracking-widest text-[#0072CE] font-bold block">WORK IN ESTONIA</span>
          </div>
        </div>
      </div>

      {/* Right Column: Responsive Register Form */}
      <div className="w-full md:w-1/2 min-h-screen flex items-center justify-center p-4 sm:p-8 relative bg-[#EAF7F8]">

        {/* Back button in top right corner */}
        <Link
          to="/"
          className="absolute top-5 right-5 z-20 flex items-center gap-1.5 px-3.5 py-1.5 bg-white/90 hover:bg-white border border-[#CCE7EB] rounded-full font-sans text-[11px] font-bold text-slate-600 hover:text-black shadow-2xs hover:shadow-xs transition-all group backdrop-blur-sm"
        >
          <ArrowLeft size={13} strokeWidth={1.5} className="group-hover:-translate-x-0.5 transition-transform" /> Volver a Inicio
        </Link>

        {/* Ambient Blur */}
        <div className="absolute top-1/4 right-1/4 w-60 h-60 bg-[#0072CE]/10 rounded-full blur-3xl pointer-events-none"></div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[390px] z-10 my-auto"
        >
          <Card className="bg-white border border-[#CCE7EB] p-6 sm:p-7 shadow-2xs border border-slate-200/70 rounded-[28px] relative overflow-hidden">
            {/* Estonian flag accent line on top */}
            <div className="absolute top-0 left-0 right-0 h-1 flex">
              <div className="flex-1 bg-[#0072CE]"></div>
              <div className="flex-1 bg-black"></div>
              <div className="flex-1 bg-[#CCE7EB]"></div>
            </div>

            <div className="mb-5 text-center pt-1">
              <h2 className="text-xl sm:text-2xl font-black font-sans text-[#002244] tracking-tight uppercase">
                Crear Cuenta
              </h2>
              <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-widest block mt-1">
                KEELELEEK ESTONIA
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="space-y-1 text-left">
                <label className="font-sans text-[11px] font-bold text-slate-700 block ml-1">
                  Nombre de Usuario
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#0072CE] transition-colors">
                    <User size={16} strokeWidth={1.5} />
                  </div>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="usuario123"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50/70 border border-slate-200 focus:border-[#0072CE] focus:bg-white rounded-xl font-sans text-xs text-slate-900 placeholder-slate-400 outline-none focus:ring-3 focus:ring-[#0072CE]/10 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1 text-left">
                <label className="font-sans text-[11px] font-bold text-slate-700 block ml-1">
                  Correo Electrónico
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#0072CE] transition-colors">
                    <Mail size={16} strokeWidth={1.5} />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu_email@developer.com"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50/70 border border-slate-200 focus:border-[#0072CE] focus:bg-white rounded-xl font-sans text-xs text-slate-900 placeholder-slate-400 outline-none focus:ring-3 focus:ring-[#0072CE]/10 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1 text-left">
                <label className="font-sans text-[11px] font-bold text-slate-700 block ml-1">
                  Contraseña (mínimo 8 caracteres)
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#0072CE] transition-colors">
                    <Lock size={16} strokeWidth={1.5} />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50/70 border border-slate-200 focus:border-[#0072CE] focus:bg-white rounded-xl font-sans text-xs text-slate-900 placeholder-slate-400 outline-none focus:ring-3 focus:ring-[#0072CE]/10 transition-all"
                  />
                </div>
              </div>

              {errorMsg && (
                <div className="text-rose-600 font-sans text-xs text-center border border-rose-200 bg-rose-50 p-2.5 rounded-xl">
                  {errorMsg}
                </div>
              )}

              {success && (
                <div className="text-emerald-700 font-sans text-xs text-center border border-emerald-200 bg-emerald-50 p-2.5 rounded-xl flex items-center justify-center gap-1.5 font-bold">
                  <ShieldCheck size={15} strokeWidth={1.5} />
                  <span>¡Registro exitoso! Iniciando sesión...</span>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                disabled={loading || success}
                className="w-full font-sans mt-1 py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#0072CE] hover:bg-[#005FA3] text-white shadow-xs hover:shadow transition-all cursor-pointer"
              >
                {loading ? 'REGISTRANDO...' : 'CREAR CUENTA'}
              </Button>
            </form>

            <div className="mt-5 text-center border-t border-slate-100 pt-4">
              <span className="font-sans text-[11px] text-slate-500">
                ¿Ya tienes una cuenta?{' '}
                <Link to="/login" className="text-[#0072CE] font-bold hover:underline">
                  Inicia sesión aquí
                </Link>
              </span>
            </div>
          </Card>
        </motion.div>
      </div>

    </div>
  );
};

export default Register;
