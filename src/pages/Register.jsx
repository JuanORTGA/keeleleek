import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Terminal, ShieldCheck, ArrowLeft } from 'lucide-react';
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
    setLoading(true);
    setErrorMsg('');
    setSuccess(false);

    try {
      await register(email, password, username);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setErrorMsg('Error de registro: ' + (err.message || 'Error desconocido.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#E3F5F7] font-sans relative overflow-hidden">

      {/* Left Column: Estonia Visual Identity (Hidden on mobile) */}
      <div className="hidden md:flex md:w-1/2 bg-slate-900 relative overflow-hidden flex-col justify-between p-12 text-white">
        {/* Background Image (Original colors, no grayscale, 100% clear) */}
        <img
          src={registerBgImg}
          alt="Estonia"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Brand / Logo (Header) in glassmorphic bubble */}
        <div className="relative z-10 self-start px-5 py-2 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-3 select-none shadow-md">
          <img src="/images/logo.png" alt="Keeleleek Logo" className="h-8 w-auto object-contain" />
          <div className="flex items-center gap-2">
            <span className="font-extrabold tracking-widest text-white text-sm font-sans">KEELELEEK</span>
            <span className="text-[8px] px-1.5 py-0.5 bg-[#0072CE] rounded font-bold uppercase tracking-wider font-mono">ESTONIA</span>
          </div>
        </div>

        {/* Motivational Quote (Footer) in glassmorphic card */}
        <div className="relative z-10 space-y-3 max-w-sm text-left p-6 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-[28px] shadow-lg">
          <span className="text-3xl text-[#0072CE] font-serif font-black leading-none block">“</span>
          <p className="text-sm font-normal text-slate-200 leading-relaxed font-sans italic -mt-2">
            Aprende el idioma de la nación más digital y tecnológica de toda Europa.
          </p>
          <div className="pt-1 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#0072CE]"></div>
            <span className="text-[9px] text-slate-350 font-mono tracking-widest uppercase">work in estonia</span>
          </div>
        </div>
      </div>

      {/* Right Column: Responsive Register Form */}
      <div className="w-full md:w-1/2 min-h-screen flex items-center justify-center p-6 sm:p-12 bg-[#E3F5F7] relative">

        {/* Back button in top right corner */}
        <Link
          to="/"
          className="absolute top-6 right-6 z-20 flex items-center gap-1.5 px-4 py-2 bg-white/80 hover:bg-white border border-slate-200/60 rounded-full font-sans text-[11px] font-bold text-slate-700 hover:text-slate-900 shadow-sm hover:shadow transition-all group backdrop-blur-sm"
        >
          <ArrowLeft size={12} className="group-hover:-translate-x-0.5 transition-transform" /> Volver a Inicio
        </Link>

        {/* Background gradients */}
        <div className="absolute top-1/4 left-1/4 w-60 h-60 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-[#0072CE]/5 rounded-full blur-3xl pointer-events-none"></div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[390px] z-10 my-auto"
        >
          {/* Brand logo (visible on mobile only) */}
          <div className="text-center space-y-1.5 select-none md:hidden mb-4">
            <h1 className="text-2xl font-black tracking-widest text-[#0072CE] leading-none font-sans">
              KEELELEEK
            </h1>
            <span className="text-[9px] font-mono tracking-widest text-[#0072CE] uppercase font-bold block">
              ESTONIA
            </span>
          </div>

          <Card className="bg-white border border-[#CCE7EB] p-6 sm:p-7 shadow-lg rounded-[28px] relative overflow-hidden">
            {/* Estonian flag accent line on top */}
            <div className="absolute top-0 left-0 right-0 h-1 flex">
              <div className="flex-1 bg-[#0072CE]"></div>
              <div className="flex-1 bg-black"></div>
              <div className="flex-1 bg-[#CCE7EB]"></div>
            </div>

            <h2 className="text-xs font-black font-sans text-slate-800 mb-4 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
              Registrar Usuario
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <Input
                label="Nombre de Usuario"
                id="register-username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="nombre_usuario"
              />

              <Input
                label="Correo Electrónico"
                id="register-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu_email@developer.com"
              />

              <Input
                label="Contraseña"
                id="register-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />

              {errorMsg && (
                <p className="text-red-500 font-sans text-xs text-center border border-red-500/20 bg-red-500/5 p-2 rounded-xl">
                  {errorMsg}
                </p>
              )}

              {success && (
                <p className="text-emerald-600 font-sans text-xs text-center border border-emerald-500/20 bg-emerald-500/5 p-2 rounded-xl flex items-center justify-center gap-1.5 animate-pulse font-bold">
                  <ShieldCheck size={14} />
                  <span>REGISTRO EXITOSO. INICIANDO...</span>
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                disabled={loading || success}
                className="w-full font-sans mt-3 py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#0072CE] hover:bg-[#005FA3] text-white shadow-xs hover:shadow transition-all"
              >
                {loading ? 'COMPILANDO...' : 'REGISTRARSE'}
              </Button>
            </form>

            <div className="mt-4 text-center">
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
