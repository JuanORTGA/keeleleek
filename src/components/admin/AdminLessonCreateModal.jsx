import React, { useState } from 'react';
import { X, Save, AlertCircle, Loader2 } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { supabase } from '../../lib/supabase';

export const AdminLessonCreateModal = ({ modules, onClose, onSuccess }) => {
  const [titulo, setTitulo] = useState('');
  const [moduleId, setModuleId] = useState('');
  
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Generador de slug simple basado en el título
  const generateSlug = (text) => {
    return text
      .toString()
      .toLowerCase()
      .normalize('NFD') // Elimina acentos
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '-') // Espacios a guiones
      .replace(/[^\w\-]+/g, '') // Elimina caracteres no alfanuméricos
      .replace(/\-\-+/g, '-') // Reemplaza múltiples guiones por uno
      .replace(/^-+/, '') // Quita guiones del inicio
      .replace(/-+$/, ''); // Quita guiones del final
  };

  const handleSave = async () => {
    if (!titulo.trim() || !moduleId) {
      setError('Por favor completa el título y selecciona un módulo.');
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const selectedModule = modules.find(m => m.id === moduleId);
      const slug = generateSlug(titulo);

      // Calcular orden (el último + 1) dentro de ese nivel
      const { data: existing } = await supabase
        .from('lecciones')
        .select('orden')
        .eq('nivel_mcer', selectedModule.nivel)
        .order('orden', { ascending: false })
        .limit(1);
      
      const nextOrden = existing && existing.length > 0 ? existing[0].orden + 1 : 1;

      const { data, error: insertError } = await supabase
        .from('lecciones')
        .insert([{
          titulo: titulo.trim(),
          slug: slug,
          modulo_id: moduleId,
          nivel_mcer: selectedModule.nivel,
          orden: nextOrden,
          publicada: false,
          contenido: {
            teoria: { introduccion: '', reglas: '', cultura: '' },
            dialogo: [],
            imagenes: [],
            ejemplos: [],
            tarea_cuaderno: {
              titulo: 'Tarea para el Cuaderno: Práctica y Escritura a Mano',
              instrucciones: 'Copia estos ejercicios a mano en tu cuaderno o libreta para afianzar la memoria ortográfica.',
              guia_apoyo: { resumen_rapido: '', errores_comunes: '', consejo_estudio: '' },
              secciones: []
            },
            ingrediente_anterior: { titulo: '', resumen: '', conexion: '' },
            siguiente_ingrediente: { titulo: '', descripcion: '', puente: '' }
          }
        }])
        .select();

      if (insertError) throw insertError;

      onSuccess(data[0].id);
    } catch (err) {
      console.error('Error creating lesson:', err);
      setError(err.message || 'Ocurrió un error al crear la lección.');
      setSaving(false);
    }
  };

  return (
    <div className="w-full mb-8">
      <Card className="w-full flex flex-col bg-white shadow-md border border-[#0072CE]/20 relative p-0 overflow-hidden rounded-[24px]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-slate-100 bg-white">
          <div>
            <span className="inline-block px-2.5 py-1 bg-blue-50 text-[#0072CE] text-[10px] font-bold tracking-widest uppercase rounded-md mb-3">
              Asistente de Creación
            </span>
            <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Crear nueva lección</h2>
            <p className="text-sm text-slate-500 mt-1.5 font-medium">
              Configura los detalles básicos. Luego serás redirigido al editor completo.
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-all self-start -mt-2 -mr-2"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50/50 space-y-6">
          {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-bold flex items-center gap-2 border border-red-100">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 font-sans">Título de la Lección</label>
            <Input
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ej: Saludos básicos"
              className="w-full bg-white border border-slate-200/80 rounded-xl py-3 px-4 text-sm text-slate-700 focus:outline-none focus:border-[#0072CE] focus:ring-4 focus:ring-[#0072CE]/10 shadow-sm transition-all font-sans"
            />
            <p className="text-[10px] text-slate-400 mt-2 font-sans font-medium ml-1">
              Slug generado automáticamente: {titulo ? generateSlug(titulo) : '...'}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 font-sans">Asignar a Módulo</label>
            <div className="relative">
              <select 
                className="w-full bg-white border border-slate-200/80 rounded-xl py-3.5 px-4 text-sm text-slate-700 focus:outline-none focus:border-[#0072CE] focus:ring-4 focus:ring-[#0072CE]/10 shadow-sm appearance-none font-medium cursor-pointer transition-all font-sans"
                value={moduleId}
                onChange={(e) => setModuleId(e.target.value)}
              >
                <option value="" className="bg-white text-slate-700">-- Selecciona un módulo --</option>
                {modules.map(mod => (
                  <option key={mod.id} value={mod.id} className="bg-white text-slate-800 font-medium">
                    [{mod.nivel}] {mod.nombre}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 md:p-8 border-t border-slate-100 bg-white">
          <button 
            onClick={onClose} 
            disabled={saving}
            className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            Cancelar
          </button>
          <button 
            onClick={handleSave} 
            disabled={saving || !titulo.trim() || !moduleId}
            className="px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#0072CE] hover:bg-[#005ba4] text-white flex items-center transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-2xs border border-slate-200/70"
          >
            {saving ? <Loader2 size={16} className="animate-spin mr-2" /> : <Save size={16} className="mr-2" />}
            {saving ? 'Creando...' : 'Crear y Editar'}
          </button>
        </div>

      </Card>
    </div>
  );
};

export default AdminLessonCreateModal;
