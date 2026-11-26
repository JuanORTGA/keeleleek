import React, { useState } from 'react';
import {
  Calendar,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Volume2,
  Sparkles,
  BookOpen,
  Code2,
  Layers,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import {
  useAllDailyContentAdminQuery,
  useCreateDailyContentMutation,
  useUpdateDailyContentMutation,
  useDeleteDailyContentMutation
} from '../../queries/useDailyContentQueries';
import { INITIAL_DAILY_LEARNING_CONTENT } from '../../data/dailyLearningData';

export const AdminDailyContent = () => {
  const [activeTab, setActiveTab] = useState('palabra_dia'); // 'palabra_dia' | 'proverbio' | 'frase_it'
  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [seedStatus, setSeedStatus] = useState(null);

  const { data: allContent = [], isLoading, isError, refetch } = useAllDailyContentAdminQuery();
  const createMutation = useCreateDailyContentMutation();
  const updateMutation = useUpdateDailyContentMutation();
  const deleteMutation = useDeleteDailyContentMutation();

  const [formData, setFormData] = useState({
    tipo: 'palabra_dia',
    estonio: '',
    espanol: '',
    fonetica: '',
    contexto: '',
    nivel: 'A1',
    orden: 1,
    activo: true
  });

  const tabItems = allContent.filter((item) => item.tipo === activeTab);

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      tipo: activeTab,
      estonio: '',
      espanol: '',
      fonetica: '',
      contexto: '',
      nivel: activeTab === 'frase_it' ? 'PROG' : 'A1',
      orden: tabItems.length + 1,
      activo: true
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      tipo: item.tipo,
      estonio: item.estonio || '',
      espanol: item.espanol || '',
      fonetica: item.fonetica || '',
      contexto: item.contexto || '',
      nivel: item.nivel || 'A1',
      orden: item.orden || 1,
      activo: item.activo ?? true
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.estonio || !formData.espanol) return;

    try {
      if (editingItem) {
        await updateMutation.mutateAsync({
          id: editingItem.id,
          updates: formData
        });
      } else {
        await createMutation.mutateAsync(formData);
      }
      setIsModalOpen(false);
      setEditingItem(null);
    } catch (err) {
      alert(`Error al guardar: ${err.message}`);
    }
  };

  const handleDelete = async (id, estonio) => {
    if (!window.confirm(`¿Seguro que deseas eliminar "${estonio}" de la base de datos?`)) return;
    try {
      await deleteMutation.mutateAsync(id);
    } catch (err) {
      alert(`Error al eliminar: ${err.message}`);
    }
  };

  const handleToggleActive = async (item) => {
    try {
      await updateMutation.mutateAsync({
        id: item.id,
        updates: { activo: !item.activo }
      });
    } catch (err) {
      alert(`Error al cambiar estado: ${err.message}`);
    }
  };

  const handleSeedInitialContent = async () => {
    if (!window.confirm('¿Deseas sembrar el contenido pedagógico inicial en la tabla Supabase?')) return;
    setSeedStatus('Sembrando contenido inicial...');
    try {
      const allSeed = [
        ...INITIAL_DAILY_LEARNING_CONTENT.palabrasDelDia,
        ...INITIAL_DAILY_LEARNING_CONTENT.proverbiosEstonios,
        ...INITIAL_DAILY_LEARNING_CONTENT.frasesIT
      ];

      for (const item of allSeed) {
        await createMutation.mutateAsync(item);
      }
      setSeedStatus('¡Semilla inicial cargada con éxito!');
      setTimeout(() => setSeedStatus(null), 3000);
      refetch();
    } catch (err) {
      setSeedStatus(`Error al sembrar: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6 text-left font-sans select-none pb-16">
      {/* Cabecera Editorial */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-[#002848] text-white text-[11px] font-mono font-bold uppercase tracking-wider">
              Admin CMS · Fase 9
            </span>
            <span className="text-xs text-slate-500 font-medium">Gestión de Microaprendizaje</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Gestión de Contenido Diario
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Controla las palabras del día, proverbios culturales y expresiones IT que se sincronizan con los estudiantes.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {allContent.length === 0 && (
            <button
              type="button"
              onClick={handleSeedInitialContent}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Sparkles size={14} className="text-[#0072CE]" />
              <span>Cargar Semilla Inicial</span>
            </button>
          )}

          <button
            type="button"
            onClick={openCreateModal}
            className="px-5 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#0058A3] text-white text-xs font-black shadow-xs flex items-center gap-2 transition-all cursor-pointer active:scale-95"
          >
            <Plus size={16} />
            <span>Nuevo Elemento</span>
          </button>
        </div>
      </div>

      {seedStatus && (
        <div className="p-3 bg-blue-50 border border-blue-200 text-[#0072CE] rounded-xl text-xs font-bold">
          {seedStatus}
        </div>
      )}

      {/* Pestañas de tipo de contenido */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        {[
          { id: 'palabra_dia', label: 'Palabras del Día', icon: BookOpen, count: allContent.filter(i => i.tipo === 'palabra_dia').length },
          { id: 'proverbio', label: 'Proverbios Estonios', icon: Sparkles, count: allContent.filter(i => i.tipo === 'proverbio').length },
          { id: 'frase_it', label: 'Frases IT & Startups', icon: Code2, count: allContent.filter(i => i.tipo === 'frase_it').length },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#002848] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'}`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Contenedor de listado */}
      {isLoading ? (
        <div className="py-16 text-center text-xs text-slate-400 space-y-2">
          <div className="w-6 h-6 border-2 border-slate-300 border-t-[#0072CE] rounded-full animate-spin mx-auto" />
          <span>Cargando contenido diario desde Supabase...</span>
        </div>
      ) : isError ? (
        <div className="p-6 bg-red-50 border border-red-200 rounded-2xl text-center space-y-2">
          <span className="text-xs font-bold text-red-700 block">No se pudo conectar con la tabla `contenido_diario`.</span>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-4 py-2 bg-red-600 text-white text-xs font-bold rounded-xl"
          >
            Reintentar
          </button>
        </div>
      ) : tabItems.length === 0 ? (
        <div className="py-16 text-center bg-slate-50 border border-slate-200 rounded-3xl space-y-3">
          <div className="w-12 h-12 bg-white rounded-2xl border border-slate-200 text-slate-400 flex items-center justify-center mx-auto shadow-2xs">
            <Calendar size={22} />
          </div>
          <h3 className="text-sm font-bold text-slate-700">No hay elementos creados para esta categoría</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Crea el primer elemento o utiliza la opción "Cargar Semilla Inicial" para poblar los datos oficiales.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden divide-y divide-slate-100 shadow-2xs">
          <div className="grid grid-cols-12 bg-slate-50 p-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            <span className="col-span-1 text-center">Orden</span>
            <span className="col-span-4">Estonio / Fonética</span>
            <span className="col-span-3">Traducción</span>
            <span className="col-span-2">Nivel & Contexto</span>
            <span className="col-span-1 text-center">Estado</span>
            <span className="col-span-1 text-right">Acciones</span>
          </div>

          {tabItems.map((item) => (
            <div
              key={item.id}
              className={`grid grid-cols-12 p-4 text-xs items-center hover:bg-slate-50/70 transition-colors ${
                !item.activo ? 'opacity-50 bg-slate-50/40' : ''
              }`}
            >
              <div className="col-span-1 text-center font-mono font-bold text-slate-500">
                #{item.orden}
              </div>

              <div className="col-span-4 min-w-0 pr-2">
                <span className="font-bold text-slate-900 block text-sm truncate">
                  {item.estonio}
                </span>
                {item.fonetica && (
                  <span className="text-[11px] font-mono text-[#0072CE] block truncate">
                    {item.fonetica}
                  </span>
                )}
              </div>

              <div className="col-span-3 min-w-0 pr-2">
                <span className="font-semibold text-slate-700 block truncate">
                  {item.espanol}
                </span>
              </div>

              <div className="col-span-2 min-w-0 pr-2">
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-mono font-bold text-[10px] uppercase">
                  {item.nivel || 'A1'}
                </span>
                {item.contexto && (
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                    {item.contexto}
                  </p>
                )}
              </div>

              <div className="col-span-1 text-center">
                <button
                  type="button"
                  onClick={() => handleToggleActive(item)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                    item.activo
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                  title={item.activo ? 'Click para pausar' : 'Click para activar'}
                >
                  {item.activo ? 'Activo' : 'Pausado'}
                </button>
              </div>

              <div className="col-span-1 flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => openEditModal(item)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-[#0072CE] hover:bg-blue-50 transition-colors cursor-pointer"
                  title="Editar"
                >
                  <Edit2 size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id, item.estonio)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Eliminar"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de Creación / Edición */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-slate-900">
                {editingItem ? 'Editar Elemento Diario' : 'Nuevo Elemento Diario'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Categoría</label>
                <select
                  value={formData.tipo}
                  onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold focus:outline-none focus:border-[#0072CE]"
                >
                  <option value="palabra_dia">Palabra del Día</option>
                  <option value="proverbio">Proverbio Estonio</option>
                  <option value="frase_it">Frase IT & Startups</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Texto en Estonio *</label>
                <input
                  type="text"
                  required
                  value={formData.estonio}
                  onChange={(e) => setFormData({ ...formData, estonio: e.target.value })}
                  placeholder="Ej: tere, Tasa sõuad..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold focus:outline-none focus:border-[#0072CE]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Traducción al Español *</label>
                <input
                  type="text"
                  required
                  value={formData.espanol}
                  onChange={(e) => setFormData({ ...formData, espanol: e.target.value })}
                  placeholder="Ej: hola, Remas despacio..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold focus:outline-none focus:border-[#0072CE]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Fonética (IPA)</label>
                  <input
                    type="text"
                    value={formData.fonetica}
                    onChange={(e) => setFormData({ ...formData, fonetica: e.target.value })}
                    placeholder="/ˈte.re/"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono focus:outline-none focus:border-[#0072CE]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nivel MCER</label>
                  <select
                    value={formData.nivel}
                    onChange={(e) => setFormData({ ...formData, nivel: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold focus:outline-none focus:border-[#0072CE]"
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                    <option value="C1">C1</option>
                    <option value="PROG">IT Tech</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Contexto Pedagógico / Uso</label>
                <textarea
                  rows={2}
                  value={formData.contexto}
                  onChange={(e) => setFormData({ ...formData, contexto: e.target.value })}
                  placeholder="Explicación breve de uso o contexto cultural..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium focus:outline-none focus:border-[#0072CE]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Orden</label>
                  <input
                    type="number"
                    value={formData.orden}
                    onChange={(e) => setFormData({ ...formData, orden: parseInt(e.target.value, 10) || 1 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono focus:outline-none focus:border-[#0072CE]"
                  />
                </div>
                <div className="pt-5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.activo}
                      onChange={(e) => setFormData({ ...formData, activo: e.target.checked })}
                      className="w-4 h-4 rounded text-[#0072CE] focus:ring-0 cursor-pointer"
                    />
                    <span className="font-bold text-slate-700">Elemento Activo</span>
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="px-5 py-2 rounded-xl bg-[#0072CE] hover:bg-[#0058A3] text-white font-bold cursor-pointer shadow-xs active:scale-95"
                >
                  {editingItem ? 'Guardar Cambios' : 'Crear Elemento'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminDailyContent;

