import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { Terminal, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-950 font-mono text-center select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md p-8 border border-slate-800 bg-slate-900/60 rounded-xl space-y-6"
      >
        <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 text-red-400 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
          404
        </div>
        
        <div className="space-y-2">
          <h2 className="text-lg font-bold text-white uppercase tracking-wider">
            ERR_PAGE_NOT_FOUND
          </h2>
          <p className="text-slate-400 text-xs font-sans leading-relaxed">
            La ruta o módulo solicitado no existe o no forma parte del árbol de lecciones compiladas en el explorador.
          </p>
        </div>

        <div className="flex justify-center pt-2">
          <Button
            onClick={() => navigate('/dashboard')}
            variant="terminal"
            className="flex items-center gap-1.5 text-xs px-4"
          >
            <Home size={14} /> Volver a la Raíz
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
