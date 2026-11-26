import React, { useState } from 'react';
import { X, Save, AlertCircle, Image as ImageIcon, Sparkles, Upload } from 'lucide-react';

export const AdminThemeModal = ({ theme = null, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    id: theme?.id || '',
    nombre: theme?.nombre || '',
    nombre_estonio: theme?.nombre_estonio || '',
    icono: theme?.icono || 'A1',
    nivel: theme?.nivel || 'A1',
    tipo: theme?.tipo || 'cotidiano',
    descripcion: theme?.descripcion || '',
    imagen: theme?.imagen || ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const EMOJI_PRESETS = ['A1', 'A2', 'B1', 'B2', 'IT', 'LEX', 'GRAM', 'TAL'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Conversión de archivo local a Data URL Base64 para que la imagen funcione offline o en cualquier entorno
  const handleImageFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError('La imagen es demasiado pesada. El tamaño máximo recomendado es de 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imagen: reader.result }));
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nombre.trim()) {
      setError('El nombre del tema en español es obligatorio.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const generatedId = formData.id || formData.nombre.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
      await onSave({
        ...formData,
        id: generatedId
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Error al guardar el tema.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full mb-8">
      <div className="bg-white border-2 border-[#002848] shadow-xs border border-slate-200/80 w-full overflow-hidden flex flex-col">
        {/* Encabezado */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-[#E3F5F7]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white flex items-center justify-center text-2xl border border-[#CCE7EB] shadow-xs">
              {formData.icono}
            </div>
            <div>
              <span className="inline-block px-2 py-0.5 bg-white text-[#0072CE] text-[10px] font-bold font-mono tracking-widest uppercase border border-[#CCE7EB]">
                {theme ? 'Editar Tarjeta de Tema' : 'Nueva Tarjeta de Tema'}
              </span>
              <h2 className="text-xl font-black text-[#002848] mt-0.5">
                {formData.nombre || 'Nombre de la Categoría'}
              </h2>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 text-slate-500 hover:text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Formulario */}
        <div className="p-6 md:p-8 bg-slate-50/50 space-y-6">
          {error && (
            <div className="p-3.5 bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider flex items-center gap-2 border border-red-200">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <form id="theme-form" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Nombre en español */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Nombre del Tema (Español) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-white border border-slate-300 focus:border-[#0072CE] outline-none text-sm font-semibold"
                  placeholder="Ej. De compras y Ropa"
                  required
                />
              </div>

              {/* Nombre en estonio */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Nombre en Estonio
                </label>
                <input
                  type="text"
                  name="nombre_estonio"
                  value={formData.nombre_estonio}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-white border border-slate-300 focus:border-[#0072CE] outline-none text-sm font-semibold"
                  placeholder="Ej. Ostlemine ja riided"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Selector de Código / Etiqueta Corta */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Etiqueta Corta / Tag
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    name="icono"
                    value={formData.icono}
                    onChange={handleChange}
                    className="w-16 text-center text-sm py-2 bg-white border border-slate-300 focus:border-[#0072CE] outline-none font-bold"
                  />
                  <div className="flex gap-1 overflow-x-auto py-1 max-w-[200px]">
                    {EMOJI_PRESETS.map((emoji) => (
                      <button
                        type="button"
                        key={emoji}
                        onClick={() => setFormData(prev => ({ ...prev, icono: emoji }))}
                        className="text-xs px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded transition-colors font-mono font-bold"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Nivel MCER */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Nivel MCER
                </label>
                <select
                  name="nivel"
                  value={formData.nivel}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-white border border-slate-300 focus:border-[#0072CE] outline-none text-sm font-semibold"
                >
                  <option value="A1">A1 (Inicial)</option>
                  <option value="A2">A2 (Básico)</option>
                  <option value="B1">B1 (Intermedio)</option>
                  <option value="B2">B2 (Avanzado)</option>
                  <option value="C1">C1 (Experto)</option>
                  <option value="PROG">PROG (Especialidad Tech / IT)</option>
                </select>
              </div>

              {/* Tipo de Tema */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Tipo de Contexto
                </label>
                <select
                  name="tipo"
                  value={formData.tipo}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-white border border-slate-300 focus:border-[#0072CE] outline-none text-sm font-semibold"
                >
                  <option value="cotidiano">Cotidiano</option>
                  <option value="vida_estonia">Vida y Trámites en Estonia</option>
                  <option value="it">Sector IT / Trabajo Tech</option>
                  <option value="gramatica">Gramatical</option>
                </select>
              </div>
            </div>

            {/* Descripción pedagógica */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Descripción de la tarjeta
              </label>
              <textarea
                name="descripcion"
                rows="2"
                value={formData.descripcion}
                onChange={handleChange}
                className="w-full px-4 py-2.5 bg-white border border-slate-300 focus:border-[#0072CE] outline-none text-sm font-medium resize-none"
                placeholder="Breve explicación de las palabras y situaciones que aprenderá el estudiante en este tema."
              />
            </div>

            {/* SECCIÓN DE IMAGEN CORRESPONDIENTE AL TEMA */}
            <div className="space-y-3 p-5 bg-white border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#002848] uppercase tracking-wide flex items-center gap-2">
                    <ImageIcon size={16} className="text-[#0072CE]" />
                    Imagen de Portada de la Tarjeta
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Puedes pegar un enlace directo URL o subir una imagen desde tu dispositivo.
                  </p>
                </div>
                {formData.imagen && (
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, imagen: '' }))}
                    className="text-xs text-red-600 hover:underline font-bold"
                  >
                    Quitar Imagen
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div className="md:col-span-2 space-y-3">
                  <input
                    type="url"
                    name="imagen"
                    value={formData.imagen}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 focus:border-[#0072CE] outline-none text-xs font-mono"
                    placeholder="https://ejemplo.com/foto-tema.jpg"
                  />
                  
                  <div className="flex items-center gap-3">
                    <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 bg-[#E3F5F7] hover:bg-[#0072CE] hover:text-white text-[#002848] border border-[#CCE7EB] text-xs font-bold uppercase transition-colors">
                      <Upload size={14} />
                      Subir archivo de imagen
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageFileChange}
                        className="hidden"
                      />
                    </label>
                    <span className="text-[11px] text-slate-400">JPG, PNG o WebP</span>
                  </div>
                </div>

                {/* Previsualización en vivo */}
                <div className="h-28 bg-[#E3F5F7] border border-[#CCE7EB] flex items-center justify-center overflow-hidden relative">
                  {formData.imagen ? (
                    <img
                      src={formData.imagen}
                      alt="Vista previa"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center text-slate-400 p-2">
                      <span className="text-2xl block mb-1">{formData.icono}</span>
                      <span className="text-[10px] font-mono uppercase text-slate-500 font-bold">Sin foto asignada</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Pie de acción */}
        <div className="p-4 border-t border-slate-200 flex justify-end gap-3 bg-white">
          <button 
            type="button" 
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-bold uppercase text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            form="theme-form"
            disabled={loading}
            className="px-6 py-2.5 text-xs font-bold uppercase text-white bg-[#002848] hover:bg-[#0072CE] transition-colors flex items-center gap-2 shadow-xs"
          >
            <Save size={16} />
            {loading ? 'Guardando...' : theme ? 'Actualizar Tema' : 'Crear Tema'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminThemeModal;
