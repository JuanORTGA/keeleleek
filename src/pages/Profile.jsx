import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useLesson } from '../hooks/useLesson';
import { useUIStore } from '../stores/useUIStore';
import { useTranslation } from '../stores/useLanguageStore';
import { storageService } from '../services/storageService';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { User, Bookmark, Settings, Award, Flame, Check, Trash2, Info, Shield, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Profile = () => {
  const { profile, logout, isAdmin } = useAuth();
  const { savedVocabulary, removeWord } = useLesson();
  const { inspectWord } = useUIStore();
  const { t, currentLang } = useTranslation();

  const [username, setUsername] = useState(profile?.nombre_usuario || '');
  const [isSaved, setIsSaved] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setErrorMsg(currentLang === 'en' ? 'Username cannot be empty.' : currentLang === 'et' ? 'Kasutajanimi ei saa olla tühi.' : 'El nombre de usuario no puede estar vacío.');
      return;
    }

    try {
      const uid = profile?.id;
      if (!uid) throw new Error('No hay sesión de usuario activa.');
      await storageService.updateProfile(uid, { nombre_usuario: username.trim() });
      setIsSaved(true);
      setErrorMsg('');
      setTimeout(() => setIsSaved(false), 3000);
    } catch (err) {
      setErrorMsg('Error: ' + err.message);
    }
  };

  const handleRemoveVocab = async (e, word) => {
    e.stopPropagation(); // Avoid triggering inspector
    await removeWord(word);
  };

  return (
    <div className="space-y-8 font-sans text-slate-800 bg-white min-h-screen pb-12">

      {/* Title */}
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-3xl font-light text-black flex items-center gap-2.5 lowercase">
          <User className="text-[#0072CE]" />
          {t('profileTitle') || 'profiil (perfil de usuario)'}
        </h2>
        <p className="text-slate-500 text-sm font-sans mt-1">
          {t('profileSubtitle') || 'Configura tus preferencias de aprendizaje y revisa tu vocabulario técnico guardado.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

        {/* Settings Column */}
        <div className="md:col-span-4 space-y-6">

          {isAdmin && (
            <Card className="bg-[#002848] text-white border border-[#0072CE]/30 p-5 rounded-2xl shadow-sm">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#0072CE] uppercase tracking-wider">
                  <Shield size={16} strokeWidth={1.5} />
                  <span>{t('profileRoleAdmin') || 'Rol: Administrador'}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {t('profileRoleAdminDesc') || 'Tienes privilegios para gestionar y editar módulos, lecciones, vocabulario y exámenes del sistema.'}
                </p>
                <Link
                  to="/admin"
                  className="w-full py-2.5 px-4 bg-[#0072CE] hover:bg-[#005FA3] text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>{t('profileGoAdmin') || 'Ir al Panel de Administración'}</span>
                  <ArrowRight size={14} strokeWidth={1.5} />
                </Link>
              </div>
            </Card>
          )}

          <Card className="bg-slate-50 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-700 font-sans uppercase tracking-wider mb-4 flex items-center gap-1.5 border-b border-slate-150 pb-2">
              <Settings size={14} className="text-[#0072CE]" /> {t('profileAccountSettings') || 'Ajustes de Cuenta'}
            </h3>

            <form onSubmit={handleSaveProfile} className="space-y-4 text-left">
              <Input
                label={t('profileUsername') || 'Nombre de Usuario'}
                id="profile-username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={t('profileUsernamePlaceholder') || 'Ingresa tu nombre...'}
              />

              {errorMsg && (
                <p className="text-red-500 text-xs font-mono">{errorMsg}</p>
              )}

              {isSaved && (
                <p className="text-emerald-600 text-xs font-mono flex items-center gap-1">
                  <Check size={12} /> {t('profileSavedSuccess') || '¡Perfil guardado con éxito!'}
                </p>
              )}

              <Button type="submit" variant="primary" className="w-full text-xs py-2.5 shadow-none rounded-xl">
                {t('profileSave') || 'Guardar Ajustes'}
              </Button>
            </form>
          </Card>

          {/* Stats Box */}
          <Card className="bg-slate-50/50 border border-slate-200 text-center font-sans">
            <h3 className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-4 font-sans">
              {currentLang === 'en' ? 'General Progress' : currentLang === 'et' ? 'Üldine areng' : 'Progreso General'}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-white border border-slate-200 rounded-2xl">
                <Flame size={18} className="text-amber-500 mx-auto mb-1 animate-pulse" fill="#fbbf24" />
                <span className="text-[9px] text-slate-450 block uppercase">{t('studyStreak') || 'Racha'}</span>
                <strong className="text-sm text-amber-600 font-sans font-bold">{profile?.racha_dias || 0} {t('days') || 'Días'}</strong>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-2xl">
                <Award size={18} className="text-[#0072CE] mx-auto mb-1" />
                <span className="text-[9px] text-slate-455 block uppercase">XP Total</span>
                <strong className="text-sm text-[#0072CE] font-sans font-bold">{profile?.puntos_totales || 0} XP</strong>
              </div>
            </div>
          </Card>
        </div>

        {/* Saved Vocabulary Column */}
        <div className="md:col-span-8 space-y-6">
          <Card className="bg-white border border-slate-200 h-full flex flex-col">
            <h3 className="text-xs font-bold text-slate-700 font-sans uppercase tracking-wider mb-2 flex items-center gap-1.5 border-b border-slate-150 pb-3">
              <Bookmark size={14} className="text-[#0072CE]" />
              {currentLang === 'en' ? 'Saved Vocabulary (Sõnavara)' : currentLang === 'et' ? 'Salvestatud sõnavara' : 'Vocabulario Guardado (Sõnavara)'}
            </h3>

            <p className="text-slate-500 text-xs font-sans mb-4">
              {currentLang === 'en'
                ? 'Words saved during your lessons. Click on any to inspect its syntax or declension.'
                : currentLang === 'et'
                  ? 'Sõnad, mille oled tundides salvestanud. Klõpsa mistahes sõnal süntaksi ja käänete vaatamiseks.'
                  : 'Palabras que has guardado durante tus lecciones. Haz clic en cualquiera para inspeccionar su sintaxis o declinación.'}
            </p>

            {savedVocabulary.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-16 text-slate-400 font-sans text-center">
                <Bookmark size={28} className="mb-2 text-slate-300" />
                <span>
                  {currentLang === 'en' ? 'No saved words yet.' : currentLang === 'et' ? 'Sul ei ole veel salvestatud sõnu.' : 'No tienes palabras guardadas.'}
                </span>
                <p className="text-[10px] text-slate-450 max-w-[200px] mt-1 font-sans">
                  {currentLang === 'en'
                    ? 'Click the bookmark icon in the grammar inspector of any lesson.'
                    : currentLang === 'et'
                      ? 'Klõpsa järjehoidja ikoonil mis tahes tunni sõnainspektoris.'
                      : 'Haz clic en el icono de guardar en el inspector de palabras de cualquier lección.'}
                </p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto max-h-[360px] pr-1 space-y-2">
                {savedVocabulary.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => inspectWord(item.palabra)}
                    className="p-3 bg-slate-50 border border-slate-200/80 hover:border-[#0072CE]/40 rounded-2xl cursor-pointer transition-all flex items-center justify-between group"
                  >
                    <div className="space-y-0.5 text-left">
                      <strong className="text-sm text-slate-800 font-sans font-bold tracking-wide">
                        {item.palabra}
                      </strong>
                      <span className="font-sans text-[9px] text-slate-450 block">
                        {currentLang === 'en' ? 'Saved:' : currentLang === 'et' ? 'Salvestatud:' : 'Guardado:'} {new Date(item.fecha_guardado).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[9px] text-slate-450 font-sans opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 font-bold">
                        <Info size={10} className="text-[#0072CE]" /> {t('vocabViewCase') || 'Ver caso'}
                      </span>
                      <button
                        onClick={(e) => handleRemoveVocab(e, item.palabra)}
                        className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-450 hover:text-red-500 transition-colors"
                        title={currentLang === 'en' ? 'Remove from my list' : currentLang === 'et' ? 'Eemalda nimekirjast' : 'Eliminar de mi lista'}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

      </div>
    </div>
  );
};

export default Profile;
