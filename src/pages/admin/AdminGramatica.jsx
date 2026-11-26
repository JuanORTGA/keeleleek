import React, { useState, useEffect } from 'react';
import { grammarService } from '../../services/grammarService';
import { 
  BookOpen, Plus, Search, Edit2, Trash2, Save, X, UserCheck, 
  HelpCircle, Sparkles, Layers, CheckCircle2, RotateCcw,
  Volume2, Table, FileText, ChevronRight, AlertCircle, ArrowUpDown,
  Compass, Zap, Lightbulb
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AdminGramatica = () => {
  const [activeTab, setActiveTab] = useState('casos'); // 'casos' | 'temas' | 'declinaciones' | 'locales' | 'verbos'
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('todas');
  const [feedbackMsg, setFeedbackMsg] = useState(null);

  // Datos principales
  const [cases, setCases] = useState([]);
  const [themes, setThemes] = useState([]);
  const [declensions, setDeclensions] = useState([]);
  const [localCases, setLocalCases] = useState(null);
  const [localClassified, setLocalClassified] = useState([]);
  const [verbSystem, setVerbSystem] = useState(null);
  const [verbClassified, setVerbClassified] = useState([]);
  const [pronounsClassified, setPronounsClassified] = useState([]);
  const [editingPronounElement, setEditingPronounElement] = useState(null);
  const [objectClassified, setObjectClassified] = useState([]);
  const [editingObjectElement, setEditingObjectElement] = useState(null);
  const [declensionClassified, setDeclensionClassified] = useState([]);
  const [editingDeclensionElement, setEditingDeclensionElement] = useState(null);
  const [syntaxClassified, setSyntaxClassified] = useState([]);
  const [editingSyntaxElement, setEditingSyntaxElement] = useState(null);

  // Modales
  const [editingCase, setEditingCase] = useState(null);
  const [editingTheme, setEditingTheme] = useState(null);
  const [editingDeclension, setEditingDeclension] = useState(null);
  const [editingSpatialWord, setEditingSpatialWord] = useState(null);
  const [editingLocalElement, setEditingLocalElement] = useState(null);
  const [editingVerbModel, setEditingVerbModel] = useState(null);
  const [editingVerbElement, setEditingVerbElement] = useState(null);

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [casesData, themesData, declData, localData, localClassifiedData, vData, verbClassifiedData, pClassifiedData, objClassifiedData, declClassifiedData, synClassifiedData] = await Promise.all([
        grammarService.getAllCases(),
        grammarService.getThemes(),
        grammarService.getDeclensionPatterns(),
        grammarService.getLocalCasesData(),
        grammarService.getLocalCasesClassified(),
        grammarService.getVerbSystemData(),
        grammarService.getVerbSystemClassified(),
        grammarService.getPronounsClassified(),
        grammarService.getObjectClassified(),
        grammarService.getDeclensionClassified(),
        grammarService.getSyntaxClassified()
      ]);
      setCases(casesData || []);
      setThemes(themesData || []);
      setDeclensions(declData || []);
      setLocalCases(localData || null);
      setLocalClassified(localClassifiedData || []);
      setVerbSystem(vData || null);
      setVerbClassified(verbClassifiedData || []);
      setPronounsClassified(pClassifiedData || []);
      setObjectClassified(objClassifiedData || []);
      setDeclensionClassified(declClassifiedData || []);
      setSyntaxClassified(synClassifiedData || []);
    } catch (err) {
      console.error('Error cargando gramática en admin:', err);
    } finally {
      setLoading(false);
    }
  };

  const showFeedback = (text, type = 'success') => {
    setFeedbackMsg({ text, type });
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  // ─────────────────────────────────────────────────────────────
  // ACCIONES: CASOS GRAMATICALES
  // ─────────────────────────────────────────────────────────────
  const handleOpenNewCase = () => {
    const nextNum = cases.length > 0 ? Math.max(...cases.map(c => c.numero || 0)) + 1 : 1;
    setEditingCase({
      id: null,
      numero: nextNum,
      slug: `caso_${nextNum}`,
      nombre_estonio: '',
      nombre_espanol: '',
      pregunta: '',
      terminacion: '',
      categoria: 'gramatical',
      nivel: 'A1',
      color: '#0072CE',
      icono: 'Bookmark',
      descripcion: '',
      regla: '',
      imagen: '',
      ejemplo_singular: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_plural: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_profesional: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      errores_frecuentes: ''
    });
  };

  const handleSaveCase = async (e) => {
    e.preventDefault();
    if (!editingCase.nombre_estonio || !editingCase.slug) {
      alert('El nombre en estonio y el slug son obligatorios.');
      return;
    }

    try {
      await grammarService.saveCase(editingCase);
      showFeedback(`Caso "${editingCase.nombre_estonio}" guardado exitosamente.`);
      setEditingCase(null);
      await loadAllData();
    } catch (err) {
      alert('Error guardando caso: ' + err.message);
    }
  };

  const handleDeleteCase = async (idOrSlug, nombre) => {
    if (!window.confirm(`¿Estás seguro de eliminar el caso "${nombre}"?`)) return;
    try {
      await grammarService.deleteCase(idOrSlug);
      showFeedback(`Caso "${nombre}" eliminado.`, 'info');
      await loadAllData();
    } catch (err) {
      alert('Error eliminando caso: ' + err.message);
    }
  };

  // ─────────────────────────────────────────────────────────────
  // ACCIONES: TEMAS GRAMATICALES
  // ─────────────────────────────────────────────────────────────
  const handleOpenNewTheme = () => {
    setEditingTheme({
      id: `tema-${Date.now()}`,
      slug: `tema_${Date.now()}`,
      title: '',
      level: 'A1',
      summary: '',
      description: '',
      topics: ['']
    });
  };

  const handleSaveTheme = async (e) => {
    e.preventDefault();
    if (!editingTheme.title) {
      alert('El título del tema es obligatorio.');
      return;
    }

    try {
      await grammarService.saveTheme({
        ...editingTheme,
        topics: Array.isArray(editingTheme.topics) 
          ? editingTheme.topics.filter(t => t.trim() !== '')
          : []
      });
      showFeedback(`Tema "${editingTheme.title}" guardado con éxito.`);
      setEditingTheme(null);
      await loadAllData();
    } catch (err) {
      alert('Error guardando tema: ' + err.message);
    }
  };

  const handleDeleteTheme = async (id, title) => {
    if (!window.confirm(`¿Eliminar el tema gramatical "${title}"?`)) return;
    try {
      await grammarService.deleteTheme(id);
      showFeedback(`Tema "${title}" eliminado.`, 'info');
      await loadAllData();
    } catch (err) {
      alert('Error eliminando tema: ' + err.message);
    }
  };

  // ─────────────────────────────────────────────────────────────
  // ACCIONES: DECLINACIONES
  // ─────────────────────────────────────────────────────────────
  const handleOpenNewDeclension = () => {
    const defaultRows = (cases.length > 0 ? cases : [
      { numero: 1, nombre_estonio: 'Nimetav', pregunta: 'Kes? Mis?' },
      { numero: 2, nombre_estonio: 'Omastav', pregunta: 'Kelle? Mille?' },
      { numero: 3, nombre_estonio: 'Osastav', pregunta: 'Keda? Mida?' },
      { numero: 4, nombre_estonio: 'Sisseütlev', pregunta: 'Kuhu?' },
      { numero: 5, nombre_estonio: 'Seesütlev', pregunta: 'Kus?' },
      { numero: 6, nombre_estonio: 'Seestütlev', pregunta: 'Kust?' },
      { numero: 7, nombre_estonio: 'Alaleütlev', pregunta: 'Kuhu?' },
      { numero: 8, nombre_estonio: 'Alalütlev', pregunta: 'Kus?' },
      { numero: 9, nombre_estonio: 'Alaltütlev', pregunta: 'Kust?' },
      { numero: 10, nombre_estonio: 'Saav', pregunta: 'Kelleks?' },
      { numero: 11, nombre_estonio: 'Rajav', pregunta: 'Kuni?' },
      { numero: 12, nombre_estonio: 'Olev', pregunta: 'Kellen?' },
      { numero: 13, nombre_estonio: 'Ilmaütlev', pregunta: 'Kelleta?' },
      { numero: 14, nombre_estonio: 'Kaasaütlev', pregunta: 'Kellega?' }
    ]).map(c => ({
      caso: c.nombre_estonio,
      numero: c.numero,
      pregunta: c.pregunta || '',
      singular: '',
      plural: '',
      sufijo_sg: '',
      sufijo_pl: ''
    }));

    setEditingDeclension({
      id: `decl-${Date.now()}`,
      palabra_base: '',
      traduccion_espanol: '',
      tipo_palabra: 'sustantivo',
      nivel: 'A1',
      notas: '',
      declinaciones: defaultRows
    });
  };

  const handleSaveDeclension = async (e) => {
    e.preventDefault();
    if (!editingDeclension.palabra_base) {
      alert('La palabra base es requerida.');
      return;
    }

    try {
      await grammarService.saveDeclensionPattern(editingDeclension);
      showFeedback(`Tabla de declinación "${editingDeclension.palabra_base}" guardada.`);
      setEditingDeclension(null);
      await loadAllData();
    } catch (err) {
      alert('Error guardando tabla: ' + err.message);
    }
  };

  const handleDeleteDeclension = async (id, palabra) => {
    if (!window.confirm(`¿Eliminar la tabla de declinación de "${palabra}"?`)) return;
    try {
      await grammarService.deleteDeclensionPattern(id);
      showFeedback(`Tabla de "${palabra}" eliminada.`, 'info');
      await loadAllData();
    } catch (err) {
      alert('Error eliminando tabla: ' + err.message);
    }
  };

  const handleSaveSpatialWord = async (updatedWord) => {
    if (!localCases) return;
    const list = localCases.modelWords || [];
    const idx = list.findIndex(w => w.palabra_base?.toLowerCase() === updatedWord.original_base?.toLowerCase() || w.palabra_base?.toLowerCase() === updatedWord.palabra_base?.toLowerCase());
    const cleanWord = { ...updatedWord };
    delete cleanWord.original_base;
    let modelWords;
    if (idx >= 0) {
      modelWords = [...list];
      modelWords[idx] = cleanWord;
    } else {
      modelWords = [...list, cleanWord];
    }
    const updated = { ...localCases, modelWords };
    setLocalCases(updated);
    await grammarService.saveLocalCasesData(updated);
    setEditingSpatialWord(null);
    showFeedback(`Modelo espacial "${cleanWord.palabra_base}" guardado.`);
  };

  const handleDeleteSpatialWord = async (palabra) => {
    if (!window.confirm(`¿Eliminar modelo espacial "${palabra}"?`)) return;
    if (!localCases) return;
    const modelWords = (localCases.modelWords || []).filter(w => w.palabra_base !== palabra);
    const updated = { ...localCases, modelWords };
    setLocalCases(updated);
    await grammarService.saveLocalCasesData(updated);
    showFeedback(`Modelo espacial "${palabra}" eliminado.`, 'info');
  };

  const handleOpenNewLocalElement = () => {
    const nextNum = localClassified.length > 0 ? Math.max(...localClassified.map(c => c.numero || 0)) + 1 : 1;
    setEditingLocalElement({
      id: null,
      numero: nextNum,
      codigo_display: `LOC. #${nextNum}`,
      slug: `caso_local_${nextNum}`,
      nombre_estonio: '',
      nombre_espanol: '',
      pregunta: '',
      terminacion: '',
      categoria: 'interior',
      nivel: 'A1',
      color: '#0072CE',
      icono: 'ArrowDownRight',
      descripcion: '',
      regla: '',
      imagen: '',
      ejemplo_singular: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_plural: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_profesional: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      errores_frecuentes: ''
    });
  };

  const handleSaveLocalElement = async (e) => {
    e.preventDefault();
    if (!editingLocalElement.nombre_estonio || !editingLocalElement.slug) {
      alert('El nombre en estonio y el slug son obligatorios.');
      return;
    }

    try {
      await grammarService.saveLocalCaseClassifiedItem(editingLocalElement);
      showFeedback(`Elemento local "${editingLocalElement.nombre_estonio}" guardado.`);
      setEditingLocalElement(null);
      await loadAllData();
    } catch (err) {
      alert('Error guardando elemento local: ' + err.message);
    }
  };

  const handleDeleteLocalElement = async (slugOrId, nombre) => {
    if (!window.confirm(`¿Eliminar elemento local "${nombre}"?`)) return;
    try {
      await grammarService.deleteLocalCaseClassifiedItem(slugOrId);
      showFeedback(`Elemento local "${nombre}" eliminado.`, 'info');
      await loadAllData();
    } catch (err) {
      alert('Error eliminando elemento local: ' + err.message);
    }
  };

  const handleOpenNewVerbElement = () => {
    const nextNum = verbClassified.length > 0 ? Math.max(...verbClassified.map(c => c.numero || 0)) + 1 : 201;
    setEditingVerbElement({
      id: null,
      numero: nextNum,
      codigo_display: `VERBO #${nextNum - 200}`,
      slug: `verbo_elemento_${nextNum}`,
      nombre_estonio: '',
      nombre_espanol: '',
      pregunta: '',
      terminacion: '',
      categoria: 'infinitivos',
      nivel: 'A1',
      color: '#0072CE',
      icono: 'Zap',
      descripcion: '',
      regla: '',
      imagen: '',
      ejemplo_singular: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_plural: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_profesional: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      errores_frecuentes: ''
    });
  };

  const handleSaveVerbElement = async (e) => {
    e.preventDefault();
    if (!editingVerbElement.nombre_estonio || !editingVerbElement.slug) {
      alert('El nombre en estonio y el slug son obligatorios.');
      return;
    }

    try {
      await grammarService.saveVerbClassifiedItem(editingVerbElement);
      showFeedback(`Elemento verbal "${editingVerbElement.nombre_estonio}" guardado.`);
      setEditingVerbElement(null);
      await loadAllData();
    } catch (err) {
      alert('Error guardando elemento verbal: ' + err.message);
    }
  };

  const handleDeleteVerbElement = async (slugOrId, nombre) => {
    if (!window.confirm(`¿Eliminar elemento verbal "${nombre}"?`)) return;
    try {
      await grammarService.deleteVerbClassifiedItem(slugOrId);
      showFeedback(`Elemento verbal "${nombre}" eliminado.`, 'info');
      await loadAllData();
    } catch (err) {
      alert('Error eliminando elemento verbal: ' + err.message);
    }
  };

  const handleOpenNewPronounElement = () => {
    const nextNum = pronounsClassified.length > 0 ? Math.max(...pronounsClassified.map(c => c.numero || 0)) + 1 : 301;
    setEditingPronounElement({
      id: null,
      numero: nextNum,
      codigo_display: `PRON. #${nextNum - 300}`,
      slug: `pronombre_elemento_${nextNum}`,
      nombre_estonio: '',
      nombre_espanol: '',
      pregunta: '',
      terminacion: '',
      categoria: 'personales',
      nivel: 'A1',
      color: '#0072CE',
      icono: 'UserCheck',
      descripcion: '',
      regla: '',
      imagen: '',
      ejemplo_singular: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_plural: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_profesional: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      errores_frecuentes: ''
    });
  };

  const handleSavePronounElement = async (e) => {
    e.preventDefault();
    if (!editingPronounElement.nombre_estonio || !editingPronounElement.slug) {
      alert('El nombre en estonio y el slug son obligatorios.');
      return;
    }

    try {
      await grammarService.savePronounClassifiedItem(editingPronounElement);
      showFeedback(`Elemento de pronombres "${editingPronounElement.nombre_estonio}" guardado.`);
      setEditingPronounElement(null);
      await loadAllData();
    } catch (err) {
      alert('Error guardando elemento de pronombres: ' + err.message);
    }
  };

  const handleDeletePronounElement = async (slugOrId, nombre) => {
    if (!window.confirm(`¿Eliminar elemento de pronombres "${nombre}"?`)) return;
    try {
      await grammarService.deletePronounClassifiedItem(slugOrId);
      showFeedback(`Elemento de pronombres "${nombre}" eliminado.`, 'info');
      await loadAllData();
    } catch (err) {
      alert('Error eliminando elemento de pronombres: ' + err.message);
    }
  };

  const handleOpenNewObjectElement = () => {
    const nextNum = objectClassified.length > 0 ? Math.max(...objectClassified.map(c => c.numero || 0)) + 1 : 401;
    setEditingObjectElement({
      id: null,
      numero: nextNum,
      codigo_display: `OBJ. #${nextNum - 400}`,
      slug: `objeto_elemento_${nextNum}`,
      nombre_estonio: '',
      nombre_espanol: '',
      pregunta: '',
      terminacion: '',
      categoria: 'parcial',
      nivel: 'A2',
      color: '#0072CE',
      icono: 'Layers',
      descripcion: '',
      regla: '',
      imagen: '',
      ejemplo_singular: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_plural: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_profesional: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      errores_frecuentes: ''
    });
  };

  const handleSaveObjectElement = async (e) => {
    e.preventDefault();
    if (!editingObjectElement.nombre_estonio || !editingObjectElement.slug) {
      alert('El nombre en estonio y el slug son obligatorios.');
      return;
    }

    try {
      await grammarService.saveObjectClassifiedItem(editingObjectElement);
      showFeedback(`Elemento de Objeto (Sihitis) "${editingObjectElement.nombre_estonio}" guardado.`);
      setEditingObjectElement(null);
      await loadAllData();
    } catch (err) {
      alert('Error guardando elemento de objeto: ' + err.message);
    }
  };

  const handleDeleteObjectElement = async (slugOrId, nombre) => {
    if (!window.confirm(`¿Eliminar elemento de objeto "${nombre}"?`)) return;
    try {
      await grammarService.deleteObjectClassifiedItem(slugOrId);
      showFeedback(`Elemento de objeto "${nombre}" eliminado.`, 'info');
      await loadAllData();
    } catch (err) {
      alert('Error eliminando elemento de objeto: ' + err.message);
    }
  };

  const handleOpenNewDeclensionElement = () => {
    const nextNum = declensionClassified.length > 0 ? Math.max(...declensionClassified.map(c => c.numero || 0)) + 1 : 501;
    setEditingDeclensionElement({
      id: null,
      numero: nextNum,
      codigo_display: `DECL. #${nextNum - 500}`,
      slug: `declinacion_patron_${nextNum}`,
      nombre_estonio: '',
      nombre_espanol: '',
      pregunta: '',
      terminacion: '',
      categoria: 'regular',
      nivel: 'A1',
      color: '#0072CE',
      icono: 'Table',
      descripcion: '',
      regla: '',
      imagen: '',
      ejemplo_singular: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_plural: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_profesional: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      errores_frecuentes: ''
    });
  };

  const handleSaveDeclensionElement = async (e) => {
    e.preventDefault();
    if (!editingDeclensionElement.nombre_estonio || !editingDeclensionElement.slug) {
      alert('El nombre en estonio y el slug son obligatorios.');
      return;
    }

    try {
      await grammarService.saveDeclensionClassifiedItem(editingDeclensionElement);
      showFeedback(`Arquetipo de declinación "${editingDeclensionElement.nombre_estonio}" guardado.`);
      setEditingDeclensionElement(null);
      await loadAllData();
    } catch (err) {
      alert('Error guardando arquetipo de declinación: ' + err.message);
    }
  };

  const handleDeleteDeclensionElement = async (slugOrId, nombre) => {
    if (!window.confirm(`¿Eliminar arquetipo de declinación "${nombre}"?`)) return;
    try {
      await grammarService.deleteDeclensionClassifiedItem(slugOrId);
      showFeedback(`Arquetipo de declinación "${nombre}" eliminado.`, 'info');
      await loadAllData();
    } catch (err) {
      alert('Error eliminando arquetipo de declinación: ' + err.message);
    }
  };

  const handleOpenNewSyntaxElement = () => {
    const nextNum = syntaxClassified.length > 0 ? Math.max(...syntaxClassified.map(c => c.numero || 0)) + 1 : 1;
    setEditingSyntaxElement({
      id: Date.now(),
      numero: nextNum,
      codigo_display: `SINT. #${nextNum}`,
      slug: `sintaxis_estructura_${nextNum}`,
      nombre_estonio: '',
      nombre_espanol: '',
      pregunta: '',
      terminacion: '',
      categoria: 'orden_oracional',
      nivel: 'A1',
      color: '#0072CE',
      icono: 'BookOpen',
      descripcion: '',
      regla: '',
      imagen: '',
      ejemplo_singular: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_plural: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      ejemplo_profesional: { estonio: '', espanol: '', palabra_base: '', forma: '' },
      errores_frecuentes: ''
    });
  };

  const handleSaveSyntaxElement = async (e) => {
    e.preventDefault();
    if (!editingSyntaxElement.nombre_estonio || !editingSyntaxElement.slug) {
      alert('El nombre en estonio y el slug son obligatorios.');
      return;
    }

    try {
      await grammarService.saveSyntaxClassifiedItem(editingSyntaxElement);
      showFeedback(`Unidad sintáctica "${editingSyntaxElement.nombre_estonio}" guardada.`);
      setEditingSyntaxElement(null);
      await loadAllData();
    } catch (err) {
      alert('Error guardando unidad sintáctica: ' + err.message);
    }
  };

  const handleDeleteSyntaxElement = async (slugOrId, nombre) => {
    if (!window.confirm(`¿Eliminar unidad sintáctica "${nombre}"?`)) return;
    try {
      await grammarService.deleteSyntaxClassifiedItem(slugOrId);
      showFeedback(`Unidad sintáctica "${nombre}" eliminada.`, 'info');
      await loadAllData();
    } catch (err) {
      alert('Error eliminando unidad sintáctica: ' + err.message);
    }
  };

  const handleSaveVerbModel = async (updatedVerb) => {
    if (!verbSystem) return;
    const list = verbSystem.modelVerbs || [];
    const idx = list.findIndex(v => v.infinitivo_ma?.toLowerCase() === updatedVerb.original_ma?.toLowerCase() || v.infinitivo_ma?.toLowerCase() === updatedVerb.infinitivo_ma?.toLowerCase());
    const cleanVerb = { ...updatedVerb };
    delete cleanVerb.original_ma;
    let modelVerbs;
    if (idx >= 0) {
      modelVerbs = [...list];
      modelVerbs[idx] = cleanVerb;
    } else {
      modelVerbs = [...list, cleanVerb];
    }
    const updated = { ...verbSystem, modelVerbs };
    setVerbSystem(updated);
    await grammarService.saveVerbSystemData(updated);
    setEditingVerbModel(null);
    showFeedback(`Modelo verbal "${cleanVerb.infinitivo_ma}" guardado.`);
  };

  const handleDeleteVerbModel = async (infinitivo) => {
    if (!window.confirm(`¿Eliminar modelo verbal "${infinitivo}"?`)) return;
    if (!verbSystem) return;
    const modelVerbs = (verbSystem.modelVerbs || []).filter(v => v.infinitivo_ma !== infinitivo);
    const updated = { ...verbSystem, modelVerbs };
    setVerbSystem(updated);
    await grammarService.saveVerbSystemData(updated);
    showFeedback(`Modelo verbal "${infinitivo}" eliminado.`, 'info');
  };

  const handleResetToDefaults = () => {
    if (!window.confirm('¿Restaurar los 14 casos canónicos y reglas de fábrica a sus valores predeterminados?')) return;
    grammarService.resetCasesToDefault();
    grammarService.resetThemesToDefault();
    grammarService.resetDeclensionPatternsToDefault();
    loadAllData();
    showFeedback('Datos gramaticales restaurados a valores oficiales.', 'info');
  };

  // Filtros
  const filteredPronounsClassified = (pronounsClassified || []).filter(c => {
    return searchTerm === '' ||
      (c.nombre_estonio && c.nombre_estonio.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.nombre_espanol && c.nombre_espanol.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.terminacion && c.terminacion.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.pregunta && c.pregunta.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  const filteredObjectClassified = (objectClassified || []).filter(c => {
    return searchTerm === '' ||
      (c.nombre_estonio && c.nombre_estonio.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.nombre_espanol && c.nombre_espanol.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.terminacion && c.terminacion.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.pregunta && c.pregunta.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  const filteredDeclensionClassified = (declensionClassified || []).filter(c => {
    return searchTerm === '' ||
      (c.nombre_estonio && c.nombre_estonio.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.nombre_espanol && c.nombre_espanol.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.terminacion && c.terminacion.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.pregunta && c.pregunta.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  const filteredSyntaxClassified = (syntaxClassified || []).filter(c => {
    return searchTerm === '' ||
      (c.nombre_estonio && c.nombre_estonio.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.nombre_espanol && c.nombre_espanol.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.terminacion && c.terminacion.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.pregunta && c.pregunta.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  const filteredCases = cases.filter(c => {
    const matchCategory = categoryFilter === 'todas' || c.categoria === categoryFilter;
    const matchSearch = searchTerm === '' ||
      c.nombre_estonio.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.nombre_espanol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.terminacion && c.terminacion.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.pregunta && c.pregunta.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchCategory && matchSearch;
  });

  const filteredThemes = themes.filter(t => {
    return searchTerm === '' ||
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.description && t.description.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  const filteredDeclensions = declensions.filter(d => {
    return searchTerm === '' ||
      d.palabra_base.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.traduccion_espanol.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const filteredLocalClassified = (localClassified || []).filter(c => {
    return searchTerm === '' ||
      (c.nombre_estonio && c.nombre_estonio.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.nombre_espanol && c.nombre_espanol.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.terminacion && c.terminacion.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (c.pregunta && c.pregunta.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  const filteredSpatialWords = (localCases?.modelWords || []).filter(w => {
    return searchTerm === '' ||
      (w.palabra_base && w.palabra_base.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (w.traduccion && w.traduccion.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (w.kuhu && w.kuhu.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (w.kus && w.kus.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (w.kust && w.kust.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  const filteredVerbModels = (verbSystem?.modelVerbs || []).filter(v => {
    return searchTerm === '' ||
      (v.infinitivo_ma && v.infinitivo_ma.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (v.infinitivo_da && v.infinitivo_da.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (v.traduccion && v.traduccion.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 font-sans text-slate-800">
      
      {/* Toast Feedback */}
      <AnimatePresence>
        {feedbackMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-2xs border border-slate-200/70 flex items-center gap-3 text-sm font-bold ${
              feedbackMsg.type === 'info' 
                ? 'bg-[#002244] text-white' 
                : 'bg-emerald-600 text-white'
            }`}
          >
            <CheckCircle2 size={18} />
            <span>{feedbackMsg.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Estilo Pinterest Board */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-6 sm:p-8 rounded-[32px] border border-[#E5E5E5] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0072CE]/10 text-[#0072CE] text-xs font-bold uppercase tracking-wider mb-2">
            <BookOpen size={14} />
            <span>Gramática & 14 Casos del Estonio</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Academia de Gramática y Casos
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl">
            Gestiona la estructura teórica: los 14 casos gramaticales canónicos, reglas de flexión, sufijos y tablas de declinación.
          </p>
        </div>

        {/* Acciones Rápidas */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={handleResetToDefaults}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-slate-700 bg-[#E9E9E9] hover:bg-[#D9D9D9] transition-colors"
            title="Restaurar datos canónicos de fábrica"
          >
            <RotateCcw size={14} />
            <span>Restaurar Fábrica</span>
          </button>
          
          {activeTab === 'casos' && (
            <button
              onClick={handleOpenNewCase}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-xs transition-all"
            >
              <Plus size={16} />
              <span>Nuevo Caso</span>
            </button>
          )}

          {activeTab === 'temas' && (
            <button
              onClick={handleOpenNewTheme}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-xs transition-all"
            >
              <Plus size={16} />
              <span>Nuevo Tema</span>
            </button>
          )}

          {activeTab === 'declinaciones' && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleOpenNewDeclensionElement}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-xs transition-all cursor-pointer"
              >
                <Plus size={16} />
                <span>Nuevo Arquetipo Clasificado</span>
              </button>
              <button
                onClick={handleOpenNewDeclension}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-slate-700 bg-[#E9E9E9] hover:bg-[#D9D9D9] transition-all cursor-pointer"
              >
                <Plus size={16} />
                <span>Nueva Tabla 14 Casos</span>
              </button>
            </div>
          )}

          {activeTab === 'objeto' && (
            <button
              onClick={handleOpenNewObjectElement}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-xs transition-all cursor-pointer"
            >
              <Plus size={16} />
              <span>Nuevo Elemento de Objeto</span>
            </button>
          )}

          {activeTab === 'locales' && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleOpenNewLocalElement}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-xs transition-all cursor-pointer"
              >
                <Plus size={16} />
                <span>Nuevo Elemento Clasificado</span>
              </button>
              <button
                onClick={() => setEditingSpatialWord({
                  palabra_base: '',
                  traduccion: '',
                  tipo: 'interior',
                  kuhu: '',
                  kus: '',
                  kust: '',
                  nota: ''
                })}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-slate-700 bg-[#E9E9E9] hover:bg-[#D9D9D9] transition-all cursor-pointer"
              >
                <Plus size={16} />
                <span>Nuevo Modelo Espacial</span>
              </button>
            </div>
          )}

          {activeTab === 'pronombres' && (
            <button
              onClick={handleOpenNewPronounElement}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-xs transition-all cursor-pointer"
            >
              <Plus size={16} />
              <span>Nuevo Pronombre Clasificado</span>
            </button>
          )}

          {activeTab === 'verbos' && (
            <button
              onClick={() => setEditingVerbModel({
                infinitivo_ma: '',
                infinitivo_da: '',
                traduccion: '',
                tipo: 'regular_vocal',
                presente: { ma: '', sa: '', ta: '', me: '', te: '', nad: '', negativo: '' },
                pasado: { ma: '', sa: '', ta: '', me: '', te: '', nad: '', negativo: '' },
                impersonal: { presente: '', pasado: '' },
                condicional: ''
              })}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-xs transition-all"
            >
              <Plus size={16} />
              <span>Nuevo Modelo Verbal</span>
            </button>
          )}
        </div>
      </div>

      {/* Pestañas de Navegación Estilo Pills de Pinterest */}
      <div className="flex items-center gap-2 bg-[#E9E9E9] p-1.5 rounded-full flex-wrap w-fit">
        <button
          onClick={() => { setActiveTab('casos'); setSearchTerm(''); }}
          className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${
            activeTab === 'casos'
              ? 'bg-[#111111] text-white shadow-xs'
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <span>1. Los 14 Casos</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20 font-mono">
            {cases.length}
          </span>
        </button>

        <button
          onClick={() => { setActiveTab('locales'); setSearchTerm(''); }}
          className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${
            activeTab === 'locales'
              ? 'bg-[#111111] text-white shadow-xs'
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <span>2. Casos Locales (Kuhu / Kus / Kust)</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20 font-mono">
            {localClassified.length}
          </span>
        </button>

        <button
          onClick={() => { setActiveTab('verbos'); setSearchTerm(''); }}
          className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${
            activeTab === 'verbos'
              ? 'bg-[#111111] text-white shadow-xs'
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <span>3. Sistema Verbal (-ma / -da)</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20 font-mono">
            {verbClassified.length || 0}
          </span>
        </button>

        <button
          onClick={() => { setActiveTab('pronombres'); setSearchTerm(''); }}
          className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${
            activeTab === 'pronombres'
              ? 'bg-[#111111] text-white shadow-xs'
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <span>4. Pronombres y Oma</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20 font-mono">
            {pronounsClassified.length}
          </span>
        </button>

        <button
          onClick={() => { setActiveTab('objeto'); setSearchTerm(''); }}
          className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${
            activeTab === 'objeto'
              ? 'bg-[#111111] text-white shadow-xs'
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <span>5. Objeto Total vs Parcial</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20 font-mono">
            {objectClassified.length}
          </span>
        </button>

        <button
          onClick={() => { setActiveTab('declinaciones'); setSearchTerm(''); }}
          className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${
            activeTab === 'declinaciones'
              ? 'bg-[#111111] text-white shadow-xs'
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <span>6. Tabla de Declinación</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20 font-mono">
            {declensionClassified.length}
          </span>
        </button>

        <button
          onClick={() => { setActiveTab('sintaxis'); setSearchTerm(''); }}
          className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${
            activeTab === 'sintaxis'
              ? 'bg-[#111111] text-white shadow-xs'
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <span>7. Estructura, Posesión y Sintaxis</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20 font-mono">
            {syntaxClassified.length}
          </span>
        </button>
      </div>

      {/* Barra de Filtros y Búsqueda Pinterest */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 bg-[#E9E9E9] rounded-full px-4 py-2.5 w-full sm:w-96">
          <Search size={16} className="text-slate-500" />
          <input
            type="text"
            placeholder={
              activeTab === 'casos' ? "Buscar caso, pregunta o terminación..." :
              activeTab === 'temas' ? "Buscar tema o regla..." :
              "Buscar palabra base o traducción..."
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-xs text-slate-800 placeholder-slate-500 w-full focus:outline-none font-medium"
          />
        </div>

        {activeTab === 'casos' && (
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            {[
              { id: 'todas', label: 'Todas' },
              { id: 'gramatical', label: 'Gramaticales (1-3)' },
              { id: 'interior', label: 'Locales Interiores (4-6)' },
              { id: 'exterior', label: 'Locales Exteriores (7-9)' },
              { id: 'funcional', label: 'Funcionales (10-14)' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  categoryFilter === cat.id
                    ? 'bg-[#0072CE] text-white shadow-xs'
                    : 'bg-[#E9E9E9] text-slate-700 hover:bg-[#D9D9D9]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Contenido según pestaña activa */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center text-slate-400 gap-3">
          <div className="w-8 h-8 rounded-full border-3 border-[#0072CE]/20 border-t-[#0072CE] animate-spin"></div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider">Cargando base de conocimiento gramatical...</span>
        </div>
      ) : (
        <>
          {/* TAB 1: LOS 14 CASOS */}
          {activeTab === 'casos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCases.map((c) => (
                <div 
                  key={c.id || c.slug}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Thumbnail preview if has image */}
                    {c.imagen && (
                      <div className="w-full h-24 mb-3 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                        <img src={c.imagen} alt={c.nombre_estonio} className="w-full h-full object-cover" />
                      </div>
                    )}

                    {/* Top row */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-[#E3F5F7] text-[#0072CE] font-mono font-extrabold text-xs flex items-center justify-center">
                          #{c.numero}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600">
                          {c.categoria}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold font-mono bg-blue-50 text-blue-700">
                        {c.nivel || 'A1'}
                      </span>
                    </div>

                    {/* Nombres */}
                    <h3 className="text-xl font-extrabold text-[#002244] tracking-tight group-hover:text-[#0072CE] transition-colors">
                      {c.nombre_estonio}
                    </h3>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      {c.nombre_espanol}
                    </p>

                    {/* Pregunta y Sufijo */}
                    <div className="mt-3.5 pt-3.5 border-t border-slate-100 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 font-medium">Pregunta:</span>
                        <span className="font-mono font-bold text-[#002244]">{c.pregunta}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 font-medium">Sufijo / Desinencia:</span>
                        <span className="font-mono font-extrabold text-[#0072CE] bg-[#E3F5F7] px-2 py-0.5 rounded">
                          {c.terminacion}
                        </span>
                      </div>
                    </div>

                    {/* Descripción breve */}
                    <p className="text-xs text-slate-600 mt-3 line-clamp-2 leading-relaxed">
                      {c.descripcion}
                    </p>
                  </div>

                  {/* Acciones */}
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-mono">
                      slug: {c.slug}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setEditingCase(c)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-[#0072CE] hover:bg-slate-100 transition-colors"
                        title="Editar caso"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteCase(c.id || c.slug, c.nombre_estonio)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Eliminar caso"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: TEMAS Y REGLAS */}
          {activeTab === 'temas' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredThemes.map((theme) => (
                <div
                  key={theme.id || theme.slug}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-extrabold bg-[#E3F5F7] text-[#0072CE]">
                        Nivel {theme.level || 'A1'}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setEditingTheme(theme)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-[#0072CE] hover:bg-slate-100 transition-colors"
                          title="Editar tema"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteTheme(theme.id, theme.title)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Eliminar tema"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    <h3 className="text-xl font-extrabold text-[#002244] tracking-tight mb-2">
                      {theme.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {theme.description || theme.summary}
                    </p>

                    {/* Subtópicos incluidos */}
                    {theme.topics && theme.topics.length > 0 && (
                      <div className="space-y-1.5 pt-3 border-t border-slate-100">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          Subtópicos cubiertos:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {theme.topics.map((t, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 rounded-md text-xs bg-slate-100 text-slate-700 font-medium"
                            >
                              • {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: TABLAS DE DECLINACIÓN */}
          {activeTab === 'declinaciones' && (
            <div className="space-y-8">
              {/* SECCIÓN 1: ARQUETIPOS CLASIFICADOS DE DECLINACIÓN (VISTA 3 COLUMNAS) */}
              <div className="bg-slate-50/70 p-6 rounded-3xl border border-slate-200/90 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                      ARQUITECTURA MORFOLÓGICA • VISTA 3 COLUMNAS
                    </span>
                    <h3 className="text-base font-bold text-slate-900">
                      1. Arquetipos Clasificados de Declinación y Gradación ({filteredDeclensionClassified.length})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Gestiona los 7 patrones tipo (Tüüpsõnad: maja, linn, kott, tuba, mõte, vesi, server) que se muestran en la vista editorial de 3 columnas.
                    </p>
                  </div>
                  <button
                    onClick={handleOpenNewDeclensionElement}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#005A9C] text-white text-xs font-bold transition-all shadow-xs cursor-pointer self-start sm:self-auto shrink-0"
                  >
                    <Plus size={15} />
                    <span>Nuevo Arquetipo</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredDeclensionClassified.map((d) => (
                    <div
                      key={d.slug || d.id}
                      className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {d.codigo_display || `DECL. #${d.numero}`}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-50 text-[#0072CE]">
                            {d.nivel || 'A1'}
                          </span>
                        </div>

                        <div className="relative aspect-16/9 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                          <img
                            src={d.imagen || 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=900&auto=format&fit=crop'}
                            alt={d.nombre_estonio}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-xs text-white text-[10px] font-mono font-bold">
                            {d.terminacion || '3 Formas Base'}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-slate-900 leading-snug">
                            {d.nombre_estonio}
                          </h4>
                          <span className="text-xs text-slate-500 font-sans block">
                            {d.nombre_espanol}
                          </span>
                        </div>

                        <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                          {d.descripcion}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-400">
                          slug: {d.slug}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setEditingDeclensionElement({ ...d })}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-[#0072CE] hover:bg-sky-50 transition-colors cursor-pointer"
                            title="Editar arquetipo"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteDeclensionElement(d.slug || d.id, d.nombre_estonio)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Eliminar arquetipo"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECCIÓN 2: TABLAS MATRICIALES DE 14 CASOS */}
              <div className="space-y-4">
                <h3 className="text-base font-extrabold text-slate-900 font-mono">
                  2. Tablas Matriciales de 14 Casos ({filteredDeclensions.length})
                </h3>
              {filteredDeclensions.map((decl) => (
                <div
                  key={decl.id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-100">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-2xl font-black text-[#002244] tracking-tight">
                          {decl.palabra_base}
                        </h3>
                        <span className="text-sm font-bold text-slate-500">
                          ({decl.traduccion_espanol})
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#E3F5F7] text-[#0072CE]">
                          {decl.tipo_palabra} • {decl.nivel}
                        </span>
                      </div>
                      {decl.notas && (
                        <p className="text-xs text-slate-500 mt-1 italic">
                          Nota: {decl.notas}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingDeclension(decl)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-[#0072CE] bg-[#E3F5F7] hover:bg-[#ccebf0] transition-colors"
                      >
                        <Edit2 size={14} />
                        <span>Editar Tabla</span>
                      </button>
                      <button
                        onClick={() => handleDeleteDeclension(decl.id, decl.palabra_base)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Eliminar tabla"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Tabla de 14 casos */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-50 text-slate-600 font-bold border-y border-slate-200 uppercase tracking-wider text-[10px]">
                          <th className="py-2.5 px-3">#</th>
                          <th className="py-2.5 px-3">Caso Estonio</th>
                          <th className="py-2.5 px-3">Pregunta</th>
                          <th className="py-2.5 px-3 text-[#0072CE]">Singular (Ainsus)</th>
                          <th className="py-2.5 px-3 text-slate-500">Sufijo Sg</th>
                          <th className="py-2.5 px-3 text-[#002244]">Plural (Mitmus)</th>
                          <th className="py-2.5 px-3 text-slate-500">Sufijo Pl</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono">
                        {(decl.declinaciones || []).map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                            <td className="py-2 px-3 font-bold text-slate-400">{row.numero || idx + 1}</td>
                            <td className="py-2 px-3 font-bold text-[#002244] font-sans">{row.caso}</td>
                            <td className="py-2 px-3 text-slate-500 font-sans">{row.pregunta}</td>
                            <td className="py-2 px-3 font-extrabold text-[#0072CE]">{row.singular || '—'}</td>
                            <td className="py-2 px-3 text-slate-400">{row.sufijo_sg || '—'}</td>
                            <td className="py-2 px-3 font-extrabold text-[#002244]">{row.plural || '—'}</td>
                            <td className="py-2 px-3 text-slate-400">{row.sufijo_pl || '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
              </div>
            </div>
          )}

          {/* TAB 4: CASOS LOCALES (TRILOGÍA KUHU / KUS / KUST) */}
          {activeTab === 'locales' && (
            <div className="space-y-8">
              {/* Concept overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono bg-[#0284C7]/10 text-[#0284C7] uppercase">
                    1. Dirección / Entrada
                  </span>
                  <h4 className="text-lg font-black text-slate-900 mt-2">Kuhu? (¿Hacia dónde?)</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Indica movimiento y destino. Interior: <strong className="text-[#0072CE]">-sse / forma corta</strong>. Exterior: <strong className="text-[#D97706]">-le</strong>.
                  </p>
                  <p className="text-[11px] text-slate-400 font-mono mt-2">
                    Verbos: minema, sõitma, panema, tulema
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono bg-[#0072CE]/10 text-[#0072CE] uppercase">
                    2. Ubicación Estática
                  </span>
                  <h4 className="text-lg font-black text-slate-900 mt-2">Kus? (¿En dónde?)</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Indica permanencia. Interior: <strong className="text-[#0072CE]">-s</strong>. Exterior: <strong className="text-[#D97706]">-l</strong> (usado también para "Mul on").
                  </p>
                  <p className="text-[11px] text-slate-400 font-mono mt-2">
                    Verbos: olema, elama, töötama, istuma
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono bg-slate-900/10 text-slate-900 uppercase">
                    3. Origen / Salida
                  </span>
                  <h4 className="text-lg font-black text-slate-900 mt-2">Kust? (¿De dónde?)</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Indica procedencia. Interior: <strong className="text-[#0072CE]">-st</strong>. Exterior: <strong className="text-[#D97706]">-lt</strong> (también de personas).
                  </p>
                  <p className="text-[11px] text-slate-400 font-mono mt-2">
                    Verbos: tulema, lahkuma, ostma, võtma
                  </p>
                </div>
              </div>

              {/* SECCIÓN 1: ELEMENTOS CLASIFICADOS (KOHAKÄÄNDED) */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                      ARQUITECTURA ESPACIAL CANÓNICA
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                      1. Elementos Clasificados de Casos Locales ({filteredLocalClassified.length})
                    </h3>
                  </div>
                  <button
                    onClick={handleOpenNewLocalElement}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-2xs transition-all cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Nuevo Elemento</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredLocalClassified.map((el) => (
                    <div
                      key={el.id || el.slug}
                      className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                    >
                      <div>
                        {el.imagen && (
                          <div className="w-full h-28 mb-3 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 relative">
                            <img src={el.imagen} alt={el.nombre_estonio} className="w-full h-full object-cover" />
                            <span className="absolute bottom-2 left-2 bg-black/75 backdrop-blur text-white px-2 py-0.5 rounded text-[10px] font-mono font-bold">
                              {el.terminacion}
                            </span>
                          </div>
                        )}

                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase bg-slate-100 text-slate-600">
                            {el.codigo_display || `CASO #${el.numero}`} • {el.nivel || 'A1'}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => setEditingLocalElement(el)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-[#0072CE] hover:bg-slate-100 transition-colors cursor-pointer"
                              title="Editar elemento clasificado"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={() => handleDeleteLocalElement(el.slug || el.id, el.nombre_estonio)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                              title="Eliminar elemento"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>

                        <h4 className="text-base font-black text-slate-900 group-hover:text-[#0072CE] transition-colors">
                          {el.nombre_estonio} — {el.nombre_espanol}
                        </h4>
                        <p className="text-xs font-semibold text-[#0072CE] mt-0.5">
                          {el.pregunta}
                        </p>
                        <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                          {el.descripcion}
                        </p>

                        {el.ejemplo_singular?.estonio && (
                          <div className="mt-3 p-2 rounded-lg bg-slate-50 text-[11px] text-slate-700">
                            <strong>Ej:</strong> {el.ejemplo_singular.estonio}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECCIÓN 2: PALABRAS MODELO ESPACIALES */}
              <div className="space-y-4 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-slate-900 font-mono">
                    2. Modelos Espaciales Registrados ({filteredSpatialWords.length})
                  </h3>
                  <button
                    onClick={() => setEditingSpatialWord({
                      palabra_base: '',
                      traduccion: '',
                      tipo: 'interior',
                      kuhu: '',
                      kus: '',
                      kust: '',
                      nota: ''
                    })}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Nuevo Modelo</span>
                  </button>
                </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredSpatialWords.map((word) => (
                  <div
                    key={word.palabra_base}
                    className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                          word.tipo === 'interior' 
                            ? 'bg-[#E3F5F7] text-[#0072CE]' 
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          Serie {word.tipo === 'interior' ? 'Interior (Sise)' : 'Exterior (Välis)'}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setEditingSpatialWord({ ...word, original_base: word.palabra_base })}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-[#0072CE] hover:bg-slate-100 transition-colors"
                            title="Editar modelo"
                          >
                            <Edit2 size={15} />
                          </button>
                          <button
                            onClick={() => handleDeleteSpatialWord(word.palabra_base)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Eliminar modelo"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>

                      <h3 className="text-xl font-black text-slate-900 tracking-tight">
                        {word.palabra_base}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500">
                        {word.traduccion}
                      </p>

                      {/* Trilogía Kuhu / Kus / Kust */}
                      <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                        <div className="bg-slate-50 rounded-xl p-2">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">KUHU?</span>
                          <span className="block text-xs font-mono font-bold text-[#0072CE] mt-0.5 truncate" title={word.kuhu}>
                            {word.kuhu}
                          </span>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-2">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">KUS?</span>
                          <span className="block text-xs font-mono font-bold text-slate-900 mt-0.5 truncate" title={word.kus}>
                            {word.kus}
                          </span>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-2">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">KUST?</span>
                          <span className="block text-xs font-mono font-bold text-slate-700 mt-0.5 truncate" title={word.kust}>
                            {word.kust}
                          </span>
                        </div>
                      </div>

                      {word.nota && (
                        <p className="text-xs text-slate-500 mt-3 italic bg-slate-50/70 p-2 rounded-lg flex items-start gap-1">
                          <Lightbulb size={12} className="text-amber-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                          <span>{word.nota}</span>
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            </div>
          )}

          {/* TAB 6: PRONOMBRES Y POSESIVOS (FASE 3) */}
          {activeTab === 'pronombres' && (
            <div className="space-y-6">
              <div className="bg-slate-50/70 p-6 rounded-3xl border border-slate-200/90 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                      ARQUITECTURA PRONOMINAL • VISTA 3 COLUMNAS
                    </span>
                    <h3 className="text-base font-bold text-slate-900">
                      Elementos Clasificados de Pronombres y Posesivos ({pronounsClassified.length})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Gestiona los pronombres personales (formas cortas y largas), la regla dorada de OMA, demostrativos concordantes, interrogativos e indefinidos.
                    </p>
                  </div>
                  <button
                    onClick={handleOpenNewPronounElement}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#005A9C] text-white text-xs font-bold transition-all shadow-xs cursor-pointer self-start sm:self-auto shrink-0"
                  >
                    <Plus size={15} />
                    <span>Nuevo Pronombre</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredPronounsClassified.map((p) => (
                    <div
                      key={p.slug || p.id}
                      className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {p.codigo_display || `PRON. #${p.numero}`}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-50 text-[#0072CE]">
                            {p.nivel || 'A1'}
                          </span>
                        </div>

                        <div className="relative aspect-16/9 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                          <img
                            src={p.imagen || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=900&auto=format&fit=crop'}
                            alt={p.nombre_estonio}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-xs text-white text-[10px] font-mono font-bold">
                            {p.terminacion || 'Forma base'}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-slate-900 leading-snug">
                            {p.nombre_estonio}
                          </h4>
                          <span className="text-xs text-slate-500 font-sans block">
                            {p.nombre_espanol}
                          </span>
                        </div>

                        <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                          {p.descripcion}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-400">
                          slug: {p.slug}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setEditingPronounElement({ ...p })}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-[#0072CE] hover:bg-sky-50 transition-colors cursor-pointer"
                            title="Editar pronombre"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeletePronounElement(p.slug || p.id, p.nombre_estonio)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Eliminar pronombre"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: OBJETO TOTAL VS PARCIAL (SIHITIS) */}
          {activeTab === 'objeto' && (
            <div className="space-y-6">
              <div className="bg-slate-50/70 p-6 rounded-3xl border border-slate-200/90 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                      ARQUITECTURA SINTÁCTICA • VISTA 3 COLUMNAS
                    </span>
                    <h3 className="text-base font-bold text-slate-900">
                      Elementos Clasificados del Objeto Directo: Osasihitis vs Täissihitis ({filteredObjectClassified.length})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Gestiona las reglas clasificadas del objeto parcial (Partitivo), objeto negativo, verbos atélicos, objeto total (Genitivo/Nominativo), contraste aspectual y árbol de decisión.
                    </p>
                  </div>
                  <button
                    onClick={handleOpenNewObjectElement}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#005A9C] text-white text-xs font-bold transition-all shadow-xs cursor-pointer self-start sm:self-auto shrink-0"
                  >
                    <Plus size={15} />
                    <span>Nuevo Elemento de Objeto</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredObjectClassified.map((o) => (
                    <div
                      key={o.slug || o.id}
                      className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {o.codigo_display || `OBJ. #${o.numero}`}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-50 text-[#0072CE]">
                            {o.nivel || 'A2'}
                          </span>
                        </div>

                        <div className="relative aspect-16/9 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                          <img
                            src={o.imagen || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=900&auto=format&fit=crop'}
                            alt={o.nombre_estonio}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-xs text-white text-[10px] font-mono font-bold">
                            {o.terminacion || 'Partitiiv / Omastav'}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-slate-900 leading-snug">
                            {o.nombre_estonio}
                          </h4>
                          <span className="text-xs text-slate-500 font-sans block">
                            {o.nombre_espanol}
                          </span>
                        </div>

                        <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                          {o.descripcion}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-400">
                          slug: {o.slug}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setEditingObjectElement({ ...o })}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-[#0072CE] hover:bg-sky-50 transition-colors cursor-pointer"
                            title="Editar elemento de objeto"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteObjectElement(o.slug || o.id, o.nombre_estonio)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Eliminar elemento de objeto"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: ESTRUCTURA, POSESIÓN, ADJETIVOS Y NÚMEROS */}
          {activeTab === 'sintaxis' && (
            <div className="space-y-6">
              <div className="bg-slate-50/70 p-6 rounded-3xl border border-slate-200/90 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                      ARQUITECTURA EDITORIAL • VISTA 3 COLUMNAS
                    </span>
                    <h3 className="text-base font-bold text-slate-900">
                      Elementos Clasificados: Estructura, Posesión, Adjetivos y Números ({filteredSyntaxClassified.length})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Gestiona las 7 unidades sintácticas ordenadas desde A1 hasta B2: orden SVO y Kas, posesión Mul on, números + Partitivo, regla V2, comparación de adjetivos, marco verbal y conectores.
                    </p>
                  </div>
                  <button
                    onClick={handleOpenNewSyntaxElement}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#005A9C] text-white text-xs font-bold transition-all shadow-xs cursor-pointer self-start sm:self-auto shrink-0"
                  >
                    <Plus size={15} />
                    <span>Nueva Unidad Sintáctica</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredSyntaxClassified.map((sItem) => (
                    <div
                      key={sItem.slug || sItem.id}
                      className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {sItem.codigo_display || `SINT. #${sItem.numero}`}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-50 text-[#0072CE]">
                            {sItem.nivel || 'A1'}
                          </span>
                        </div>

                        <div className="relative aspect-16/9 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                          <img
                            src={sItem.imagen || 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=900&auto=format&fit=crop'}
                            alt={sItem.nombre_estonio}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-xs text-white text-[10px] font-mono font-bold truncate max-w-[90%]">
                            {sItem.terminacion || 'Lauseehitus'}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-slate-900 leading-snug">
                            {sItem.nombre_estonio}
                          </h4>
                          <span className="text-xs text-slate-500 font-sans block">
                            {sItem.nombre_espanol}
                          </span>
                        </div>

                        <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                          {sItem.descripcion}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-400">
                          slug: {sItem.slug}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setEditingSyntaxElement({ ...sItem })}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-[#0072CE] hover:bg-sky-50 transition-colors cursor-pointer"
                            title="Editar unidad sintáctica"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteSyntaxElement(sItem.slug || sItem.id, sItem.nombre_estonio)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Eliminar unidad sintáctica"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: SISTEMA VERBAL (-MA / -DA) */}
          {activeTab === 'verbos' && (
            <div className="space-y-6">
              {/* ELEMENTOS CLASIFICADOS DEL SISTEMA VERBAL (9 ELEMENTOS) */}
              <div className="bg-slate-50/70 p-6 rounded-3xl border border-slate-200/90 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                      ARQUITECTURA EDITORIAL • VISTA 3 COLUMNAS
                    </span>
                    <h3 className="text-base font-bold text-slate-900">
                      Elementos Clasificados de la Arquitectura Verbal ({verbClassified.length})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Gestiona los 9 elementos de la arquitectura verbal con portadas, terminaciones, conjugación, ejemplos y alertas pedagógicas.
                    </p>
                  </div>
                  <button
                    onClick={handleOpenNewVerbElement}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#005A9C] text-white text-xs font-bold transition-all shadow-xs cursor-pointer self-start sm:self-auto shrink-0"
                  >
                    <Plus size={15} />
                    <span>Nuevo Elemento Verbal</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {verbClassified.map((v) => (
                    <div
                      key={v.slug || v.id}
                      className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {v.codigo_display || `VERBO #${v.numero}`}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-50 text-[#0072CE]">
                            {v.nivel || 'A1'}
                          </span>
                        </div>

                        <div className="relative aspect-16/9 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                          <img
                            src={v.imagen || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=900&auto=format&fit=crop'}
                            alt={v.nombre_estonio}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-xs text-white text-[10px] font-mono font-bold">
                            {v.terminacion || '-ma / -da'}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-slate-900 leading-snug">
                            {v.nombre_estonio}
                          </h4>
                          <span className="text-xs text-slate-500 font-sans block">
                            {v.nombre_espanol}
                          </span>
                        </div>

                        <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                          {v.descripcion}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-400">
                          slug: {v.slug}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setEditingVerbElement({ ...v })}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-[#0072CE] hover:bg-sky-50 transition-colors"
                            title="Editar elemento verbal"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteVerbElement(v.slug || v.id, v.nombre_estonio)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            title="Eliminar elemento verbal"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resumen Infinitivos */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold font-mono bg-[#E3F5F7] text-[#0072CE]">
                      Infinitivo -MA (Supino)
                    </span>
                    <span className="text-xs font-bold text-slate-400">Movimiento / Obligación</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    Encabeza el diccionario. Obligatorio con verbos de movimiento (minema, tulema), comienzo (hakkama), obligación (pidama) y aprendizaje (õppima).
                  </p>
                  <div className="bg-slate-50 rounded-xl p-2.5 text-xs font-mono text-[#002244]">
                    Ej: <em>Ma pean täna palju töötama.</em> (Tengo que trabajar mucho hoy)
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold font-mono bg-indigo-50 text-indigo-700">
                      Infinitivo -DA / -TA / -A
                    </span>
                    <span className="text-xs font-bold text-slate-400">Deseo / Capacidad</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    Expresa deseo (tahtma), capacidad (oskama, saama), permiso (tohtima), gusto (meeldima) y tras expresiones con adjetivos impersonales (on raske).
                  </p>
                  <div className="bg-slate-50 rounded-xl p-2.5 text-xs font-mono text-[#002244]">
                    Ej: <em>Ma tahan kohvi juua.</em> (Quiero beber café)
                  </div>
                </div>
              </div>

              {/* Lista de Modelos Verbales */}
              <div className="flex items-center justify-between pt-2">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 font-mono">
                  Modelos Verbales y Conjugaciones ({filteredVerbModels.length})
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredVerbModels.map((verb) => (
                  <div
                    key={verb.infinitivo_ma}
                    className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold font-mono bg-slate-100 text-slate-600">
                          {verb.tipo || 'regular'}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setEditingVerbModel({ ...verb, original_ma: verb.infinitivo_ma })}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-[#0072CE] hover:bg-slate-100 transition-colors"
                            title="Editar verbo"
                          >
                            <Edit2 size={15} />
                          </button>
                          <button
                            onClick={() => handleDeleteVerbModel(verb.infinitivo_ma)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Eliminar verbo"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-baseline gap-2">
                        <h3 className="text-2xl font-black text-[#002244] tracking-tight">
                          {verb.infinitivo_ma}
                        </h3>
                        <span className="text-sm font-bold text-slate-400">/</span>
                        <span className="text-lg font-bold text-[#0072CE]">
                          {verb.infinitivo_da}
                        </span>
                        <span className="text-xs font-semibold text-slate-500 ml-1">
                          ({verb.traduccion})
                        </span>
                      </div>

                      {/* Presente */}
                      {verb.presente && (
                        <div className="mt-4 pt-3 border-t border-slate-100">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block mb-1.5">
                            Presente (Olevik):
                          </span>
                          <div className="grid grid-cols-3 gap-1.5 text-xs font-mono">
                            <div className="bg-slate-50 p-1.5 rounded"><span className="text-slate-400">ma:</span> <strong>{verb.presente.ma}</strong></div>
                            <div className="bg-slate-50 p-1.5 rounded"><span className="text-slate-400">sa:</span> <strong>{verb.presente.sa}</strong></div>
                            <div className="bg-slate-50 p-1.5 rounded"><span className="text-slate-400">ta:</span> <strong>{verb.presente.ta}</strong></div>
                            <div className="bg-slate-50 p-1.5 rounded"><span className="text-slate-400">me:</span> <strong>{verb.presente.me}</strong></div>
                            <div className="bg-slate-50 p-1.5 rounded"><span className="text-slate-400">te:</span> <strong>{verb.presente.te}</strong></div>
                            <div className="bg-slate-50 p-1.5 rounded"><span className="text-slate-400">nad:</span> <strong>{verb.presente.nad}</strong></div>
                          </div>
                          {verb.presente.negativo && (
                            <div className="mt-1 text-[11px] font-mono text-slate-500">
                              Negación: <strong className="text-rose-600">{verb.presente.negativo}</strong>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Pasado */}
                      {verb.pasado && (
                        <div className="mt-3 pt-3 border-t border-slate-100">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#002244] block mb-1.5">
                            Pasado (Lihtminevik):
                          </span>
                          <div className="grid grid-cols-3 gap-1.5 text-xs font-mono">
                            <div className="bg-slate-50 p-1.5 rounded"><span className="text-slate-400">ma:</span> <strong>{verb.pasado.ma}</strong></div>
                            <div className="bg-slate-50 p-1.5 rounded"><span className="text-slate-400">sa:</span> <strong>{verb.pasado.sa}</strong></div>
                            <div className="bg-slate-50 p-1.5 rounded"><span className="text-slate-400">ta:</span> <strong>{verb.pasado.ta}</strong></div>
                            <div className="bg-slate-50 p-1.5 rounded"><span className="text-slate-400">me:</span> <strong>{verb.pasado.me}</strong></div>
                            <div className="bg-slate-50 p-1.5 rounded"><span className="text-slate-400">te:</span> <strong>{verb.pasado.te}</strong></div>
                            <div className="bg-slate-50 p-1.5 rounded"><span className="text-slate-400">nad:</span> <strong>{verb.pasado.nad}</strong></div>
                          </div>
                          {verb.pasado.negativo && (
                            <div className="mt-1 text-[11px] font-mono text-slate-500">
                              Negación: <strong className="text-rose-600">{verb.pasado.negativo}</strong>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Impersonal & Condicional */}
                      <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                        <span>Impersonal: <strong>{verb.impersonal?.presente || '—'}</strong></span>
                        <span>Condicional: <strong>{verb.condicional || '—'}</strong></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EDITOR DE CASO GRAMATICAL
          ───────────────────────────────────────────────────────────── */}
      {editingCase && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xs border border-slate-200/80 border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  CONFIGURACIÓN DE CASO GRAMATICAL
                </span>
                <h2 className="text-xl font-bold text-[#002244]">
                  {editingCase.nombre_estonio || 'Nuevo Caso Gramatical'}
                </h2>
              </div>
              <button
                onClick={() => setEditingCase(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveCase} className="p-6 space-y-6">
              {/* Bloque 1: Identificación básica */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Número de Caso (1-14)</label>
                  <input
                    type="number"
                    min="1"
                    max="14"
                    value={editingCase.numero || 1}
                    onChange={(e) => setEditingCase({ ...editingCase, numero: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Slug (Identificador URL)</label>
                  <input
                    type="text"
                    value={editingCase.slug || ''}
                    onChange={(e) => setEditingCase({ ...editingCase, slug: e.target.value.toLowerCase().trim() })}
                    placeholder="ej: sisseytlev"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nivel MCER</label>
                  <select
                    value={editingCase.nivel || 'A1'}
                    onChange={(e) => setEditingCase({ ...editingCase, nivel: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  >
                    <option value="A1">A1 - Principiante</option>
                    <option value="A2">A2 - Elemental</option>
                    <option value="B1">B1 - Intermedio</option>
                    <option value="B2">B2 - Intermedio Alto</option>
                    <option value="C1">C1 - Avanzado</option>
                  </select>
                </div>
              </div>

              {/* Bloque 2: Nombres y Preguntas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre en Estonio</label>
                  <input
                    type="text"
                    value={editingCase.nombre_estonio || ''}
                    onChange={(e) => setEditingCase({ ...editingCase, nombre_estonio: e.target.value })}
                    placeholder="ej: Sisseütlev"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre en Español</label>
                  <input
                    type="text"
                    value={editingCase.nombre_espanol || ''}
                    onChange={(e) => setEditingCase({ ...editingCase, nombre_espanol: e.target.value })}
                    placeholder="ej: Illativo (Hacia dentro)"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pregunta Clave</label>
                  <input
                    type="text"
                    value={editingCase.pregunta || ''}
                    onChange={(e) => setEditingCase({ ...editingCase, pregunta: e.target.value })}
                    placeholder="ej: Kuhu? (¿Hacia dónde?)"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Terminación / Sufijo</label>
                  <input
                    type="text"
                    value={editingCase.terminacion || ''}
                    onChange={(e) => setEditingCase({ ...editingCase, terminacion: e.target.value })}
                    placeholder="ej: -sse / lühike sisseütlev"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono font-bold text-[#0072CE] focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Familia / Categoría</label>
                  <select
                    value={editingCase.categoria || 'gramatical'}
                    onChange={(e) => setEditingCase({ ...editingCase, categoria: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  >
                    <option value="gramatical">Gramatical (1-3)</option>
                    <option value="interior">Locativo Interior (4-6)</option>
                    <option value="exterior">Locativo Exterior (7-9)</option>
                    <option value="funcional">Funcional / Otros (10-14)</option>
                  </select>
                </div>
              </div>

              {/* Bloque 3: Explicación y Regla */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Descripción Pedagógica</label>
                <textarea
                  rows={2}
                  value={editingCase.descripcion || ''}
                  onChange={(e) => setEditingCase({ ...editingCase, descripcion: e.target.value })}
                  placeholder="¿Para qué sirve este caso y cómo debe entenderlo un hispanohablante?"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Regla de Formación Morfológica</label>
                <textarea
                  rows={2}
                  value={editingCase.regla || ''}
                  onChange={(e) => setEditingCase({ ...editingCase, regla: e.target.value })}
                  placeholder="ej: Se construye añadiendo la terminación al genitivo singular..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">URL de la Imagen de Fondo / Portada</label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={editingCase.imagen || ''}
                    onChange={(e) => setEditingCase({ ...editingCase, imagen: e.target.value })}
                    placeholder="https://images.unsplash.com/... o ruta de imagen"
                    className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  />
                  {editingCase.imagen && (
                    <img 
                      src={editingCase.imagen} 
                      alt="Preview" 
                      className="w-10 h-10 rounded-lg object-cover border border-slate-200"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                </div>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Esta imagen aparecerá en la parte superior de la tarjeta en la vista de los estudiantes.
                </span>
              </div>

              {/* Bloque 4: Ejemplos Estructurados */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  Ejemplos Contextuales (Singular, Plural e IT)
                </span>

                {/* Singular */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Singular (Estonio)</label>
                    <input
                      type="text"
                      value={editingCase.ejemplo_singular?.estonio || ''}
                      onChange={(e) => setEditingCase({
                        ...editingCase,
                        ejemplo_singular: { ...editingCase.ejemplo_singular, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Singular (Español)</label>
                    <input
                      type="text"
                      value={editingCase.ejemplo_singular?.espanol || ''}
                      onChange={(e) => setEditingCase({
                        ...editingCase,
                        ejemplo_singular: { ...editingCase.ejemplo_singular, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>

                {/* Plural */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Plural (Estonio)</label>
                    <input
                      type="text"
                      value={editingCase.ejemplo_plural?.estonio || ''}
                      onChange={(e) => setEditingCase({
                        ...editingCase,
                        ejemplo_plural: { ...editingCase.ejemplo_plural, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Plural (Español)</label>
                    <input
                      type="text"
                      value={editingCase.ejemplo_plural?.espanol || ''}
                      onChange={(e) => setEditingCase({
                        ...editingCase,
                        ejemplo_plural: { ...editingCase.ejemplo_plural, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>

                {/* Profesional / IT */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Profesional / IT (Estonio)</label>
                    <input
                      type="text"
                      value={editingCase.ejemplo_profesional?.estonio || ''}
                      onChange={(e) => setEditingCase({
                        ...editingCase,
                        ejemplo_profesional: { ...editingCase.ejemplo_profesional, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Profesional / IT (Español)</label>
                    <input
                      type="text"
                      value={editingCase.ejemplo_profesional?.espanol || ''}
                      onChange={(e) => setEditingCase({
                        ...editingCase,
                        ejemplo_profesional: { ...editingCase.ejemplo_profesional, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Errores frecuentes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Errores Comunes de Hispanohablantes</label>
                <textarea
                  rows={2}
                  value={editingCase.errores_frecuentes || ''}
                  onChange={(e) => setEditingCase({ ...editingCase, errores_frecuentes: e.target.value })}
                  placeholder="ej: Confundir el sufijo de lugar interior (-s) con exterior (-l)..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              {/* Botones de acción */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingCase(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-md transition-all"
                >
                  <Save size={16} />
                  <span>Guardar Caso</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EDITOR DE TEMA GRAMATICAL
          ───────────────────────────────────────────────────────────── */}
      {editingTheme && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-xs border border-slate-200/80 border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  CONFIGURACIÓN DE TEMA
                </span>
                <h2 className="text-xl font-bold text-[#002244]">
                  {editingTheme.title || 'Nuevo Tema Gramatical'}
                </h2>
              </div>
              <button
                onClick={() => setEditingTheme(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveTheme} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Título del Tema</label>
                <input
                  type="text"
                  value={editingTheme.title || ''}
                  onChange={(e) => setEditingTheme({ ...editingTheme, title: e.target.value })}
                  placeholder="ej: Sistema Verbal: Infinitivos -ma vs -da"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#0072CE] focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nivel MCER</label>
                  <select
                    value={editingTheme.level || 'A1'}
                    onChange={(e) => setEditingTheme({ ...editingTheme, level: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                    <option value="C1">C1</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Identificador Slug</label>
                  <input
                    type="text"
                    value={editingTheme.slug || editingTheme.id || ''}
                    onChange={(e) => setEditingTheme({ ...editingTheme, slug: e.target.value.toLowerCase().trim() })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Resumen / Descripción Pedagógica</label>
                <textarea
                  rows={3}
                  value={editingTheme.description || editingTheme.summary || ''}
                  onChange={(e) => setEditingTheme({ 
                    ...editingTheme, 
                    description: e.target.value,
                    summary: e.target.value
                  })}
                  placeholder="Explica brevemente los conceptos que cubre este tema."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subtópicos (separados por coma)</label>
                <input
                  type="text"
                  value={Array.isArray(editingTheme.topics) ? editingTheme.topics.join(', ') : ''}
                  onChange={(e) => setEditingTheme({
                    ...editingTheme,
                    topics: e.target.value.split(',').map(s => s.trim())
                  })}
                  placeholder="ej: Infinitivo -ma, Infinitivo -da, Verbos modales"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingTheme(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-md"
                >
                  <Save size={16} />
                  <span>Guardar Tema</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EDITOR DE TABLA DE DECLINACIÓN
          ───────────────────────────────────────────────────────────── */}
      {editingDeclension && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-xs border border-slate-200/80 border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  CONFIGURACIÓN DE TABLA DE DECLINACIÓN
                </span>
                <h2 className="text-xl font-bold text-[#002244]">
                  {editingDeclension.palabra_base ? `Declinación: ${editingDeclension.palabra_base}` : 'Nueva Tabla'}
                </h2>
              </div>
              <button
                onClick={() => setEditingDeclension(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveDeclension} className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Palabra Base (Estonio)</label>
                  <input
                    type="text"
                    value={editingDeclension.palabra_base || ''}
                    onChange={(e) => setEditingDeclension({ ...editingDeclension, palabra_base: e.target.value })}
                    placeholder="ej: maja"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Traducción (Español)</label>
                  <input
                    type="text"
                    value={editingDeclension.traduccion_espanol || ''}
                    onChange={(e) => setEditingDeclension({ ...editingDeclension, traduccion_espanol: e.target.value })}
                    placeholder="ej: casa"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tipo de Palabra</label>
                  <input
                    type="text"
                    value={editingDeclension.tipo_palabra || 'sustantivo'}
                    onChange={(e) => setEditingDeclension({ ...editingDeclension, tipo_palabra: e.target.value })}
                    placeholder="ej: sustantivo"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nivel MCER</label>
                  <select
                    value={editingDeclension.nivel || 'A1'}
                    onChange={(e) => setEditingDeclension({ ...editingDeclension, nivel: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Notas Morfológicas / Gradación</label>
                <input
                  type="text"
                  value={editingDeclension.notas || ''}
                  onChange={(e) => setEditingDeclension({ ...editingDeclension, notas: e.target.value })}
                  placeholder="ej: Palabra regular terminada en vocal. No tiene alternancia."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              {/* Matriz de los 14 casos */}
              <div>
                <span className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE] mb-2">
                  Formas declinadas en los 14 Casos:
                </span>
                <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                        <th className="p-2.5">#</th>
                        <th className="p-2.5">Caso</th>
                        <th className="p-2.5">Singular (Ainsus)</th>
                        <th className="p-2.5">Plural (Mitmus)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(editingDeclension.declinaciones || []).map((row, idx) => (
                        <tr key={idx}>
                          <td className="p-2 font-mono font-bold text-slate-400 text-center">{idx + 1}</td>
                          <td className="p-2 font-bold text-[#002244] whitespace-nowrap">{row.caso}</td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={row.singular || ''}
                              onChange={(e) => {
                                const copy = [...editingDeclension.declinaciones];
                                copy[idx] = { ...copy[idx], singular: e.target.value };
                                setEditingDeclension({ ...editingDeclension, declinaciones: copy });
                              }}
                              className="w-full px-2 py-1 border border-slate-200 rounded-lg text-xs font-mono font-bold text-[#0072CE]"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={row.plural || ''}
                              onChange={(e) => {
                                const copy = [...editingDeclension.declinaciones];
                                copy[idx] = { ...copy[idx], plural: e.target.value };
                                setEditingDeclension({ ...editingDeclension, declinaciones: copy });
                              }}
                              className="w-full px-2 py-1 border border-slate-200 rounded-lg text-xs font-mono font-bold text-[#002244]"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingDeclension(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-md"
                >
                  <Save size={16} />
                  <span>Guardar Tabla</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EDITOR DE ELEMENTO LOCAL CLASIFICADO
          ───────────────────────────────────────────────────────────── */}
      {editingLocalElement && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xs border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  CONFIGURACIÓN DE CASO LOCAL CLASIFICADO (KOHAKÄÄNDED)
                </span>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingLocalElement.nombre_estonio || 'Nuevo Elemento Clasificado'}
                </h2>
              </div>
              <button
                onClick={() => setEditingLocalElement(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveLocalElement} className="p-6 space-y-4">
              {/* Nombres y Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre en Estonio *</label>
                  <input
                    type="text"
                    required
                    value={editingLocalElement.nombre_estonio || ''}
                    onChange={(e) => setEditingLocalElement({ ...editingLocalElement, nombre_estonio: e.target.value })}
                    placeholder="ej: Sisseütlev"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-semibold focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre en Español *</label>
                  <input
                    type="text"
                    required
                    value={editingLocalElement.nombre_espanol || ''}
                    onChange={(e) => setEditingLocalElement({ ...editingLocalElement, nombre_espanol: e.target.value })}
                    placeholder="ej: Illativo Interior"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Slug URL *</label>
                  <input
                    type="text"
                    required
                    value={editingLocalElement.slug || ''}
                    onChange={(e) => setEditingLocalElement({ ...editingLocalElement, slug: e.target.value })}
                    placeholder="ej: sisseytlev"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
              </div>

              {/* Código, Número, Nivel y Categoría */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Código Visual</label>
                  <input
                    type="text"
                    value={editingLocalElement.codigo_display || ''}
                    onChange={(e) => setEditingLocalElement({ ...editingLocalElement, codigo_display: e.target.value })}
                    placeholder="ej: LOC. #1"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Número</label>
                  <input
                    type="number"
                    value={editingLocalElement.numero || 4}
                    onChange={(e) => setEditingLocalElement({ ...editingLocalElement, numero: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nivel MCER</label>
                  <select
                    value={editingLocalElement.nivel || 'A1'}
                    onChange={(e) => setEditingLocalElement({ ...editingLocalElement, nivel: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold bg-white"
                  >
                    <option value="A1">A1 (Inicial)</option>
                    <option value="A2">A2 (Básico)</option>
                    <option value="B1">B1 (Intermedio)</option>
                    <option value="B2">B2 (Avanzado)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Categoría</label>
                  <select
                    value={editingLocalElement.categoria || 'interior'}
                    onChange={(e) => setEditingLocalElement({ ...editingLocalElement, categoria: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold bg-white"
                  >
                    <option value="interior">Trilogía Interior</option>
                    <option value="exterior">Trilogía Exterior</option>
                    <option value="especiales">Especiales / Lógica</option>
                  </select>
                </div>
              </div>

              {/* Pregunta, Sufijo e Imagen */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pregunta Rector</label>
                  <input
                    type="text"
                    value={editingLocalElement.pregunta || ''}
                    onChange={(e) => setEditingLocalElement({ ...editingLocalElement, pregunta: e.target.value })}
                    placeholder="ej: Kuhu? (¿Hacia dónde?)"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Terminación / Sufijo</label>
                  <input
                    type="text"
                    value={editingLocalElement.terminacion || ''}
                    onChange={(e) => setEditingLocalElement({ ...editingLocalElement, terminacion: e.target.value })}
                    placeholder="ej: -sse"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono font-bold focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">URL Portada Fotográfica</label>
                  <input
                    type="url"
                    value={editingLocalElement.imagen || ''}
                    onChange={(e) => setEditingLocalElement({ ...editingLocalElement, imagen: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Descripción Lingüística</label>
                <textarea
                  rows={2}
                  value={editingLocalElement.descripcion || ''}
                  onChange={(e) => setEditingLocalElement({ ...editingLocalElement, descripcion: e.target.value })}
                  placeholder="Explica cuándo y cómo se usa este caso espacial..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              {/* Regla de formación */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Regla de Formación</label>
                <textarea
                  rows={2}
                  value={editingLocalElement.regla || ''}
                  onChange={(e) => setEditingLocalElement({ ...editingLocalElement, regla: e.target.value })}
                  placeholder="Raíz del genitivo + sufijo..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              {/* Ejemplos */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-3">
                <span className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
                  Ejemplos en Contexto Real:
                </span>
                
                {/* Singular */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Singular (Estonio)</label>
                    <input
                      type="text"
                      value={editingLocalElement.ejemplo_singular?.estonio || ''}
                      onChange={(e) => setEditingLocalElement({
                        ...editingLocalElement,
                        ejemplo_singular: { ...editingLocalElement.ejemplo_singular, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Singular (Español)</label>
                    <input
                      type="text"
                      value={editingLocalElement.ejemplo_singular?.espanol || ''}
                      onChange={(e) => setEditingLocalElement({
                        ...editingLocalElement,
                        ejemplo_singular: { ...editingLocalElement.ejemplo_singular, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>

                {/* Plural */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Plural (Estonio)</label>
                    <input
                      type="text"
                      value={editingLocalElement.ejemplo_plural?.estonio || ''}
                      onChange={(e) => setEditingLocalElement({
                        ...editingLocalElement,
                        ejemplo_plural: { ...editingLocalElement.ejemplo_plural, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Plural (Español)</label>
                    <input
                      type="text"
                      value={editingLocalElement.ejemplo_plural?.espanol || ''}
                      onChange={(e) => setEditingLocalElement({
                        ...editingLocalElement,
                        ejemplo_plural: { ...editingLocalElement.ejemplo_plural, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Errores frecuentes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Precaución Gramatical / Errores Frecuentes</label>
                <textarea
                  rows={2}
                  value={editingLocalElement.errores_frecuentes || ''}
                  onChange={(e) => setEditingLocalElement({ ...editingLocalElement, errores_frecuentes: e.target.value })}
                  placeholder="ej: Confundir illativo (interior) con alativo (exterior)..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              {/* Botones de acción */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingLocalElement(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-md transition-all cursor-pointer"
                >
                  <Save size={16} />
                  <span>Guardar Elemento Local</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EDITOR DE ELEMENTO VERBAL CLASIFICADO (FASE 2)
          ───────────────────────────────────────────────────────────── */}
      {editingVerbElement && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  ARQUITECTURA VERBAL • ELEMENTO CLASIFICADO
                </span>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingVerbElement.nombre_estonio || 'Nuevo Elemento Verbal'}
                </h2>
              </div>
              <button
                onClick={() => setEditingVerbElement(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveVerbElement} className="p-6 space-y-5">
              {/* Bloque 1: Identificación y código */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Código Display</label>
                  <input
                    type="text"
                    value={editingVerbElement.codigo_display || ''}
                    onChange={(e) => setEditingVerbElement({ ...editingVerbElement, codigo_display: e.target.value })}
                    placeholder="ej: VERBO #1 o TIEMPO #2"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Número ID</label>
                  <input
                    type="number"
                    value={editingVerbElement.numero || 201}
                    onChange={(e) => setEditingVerbElement({ ...editingVerbElement, numero: parseInt(e.target.value) || 201 })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nivel MCER</label>
                  <select
                    value={editingVerbElement.nivel || 'A1'}
                    onChange={(e) => setEditingVerbElement({ ...editingVerbElement, nivel: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  >
                    <option value="A1">A1 - Inicial</option>
                    <option value="A2">A2 - Intermedio</option>
                    <option value="B1">B1 - Autonomía</option>
                    <option value="B2">B2 - Avanzado</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Categoría</label>
                  <select
                    value={editingVerbElement.categoria || 'infinitivos'}
                    onChange={(e) => setEditingVerbElement({ ...editingVerbElement, categoria: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  >
                    <option value="infinitivos">Infinitivos (-ma/-da)</option>
                    <option value="tiempos">Tiempos Verbales</option>
                    <option value="modos_voces">Modos y Voces (Impersonal/Cond.)</option>
                  </select>
                </div>
              </div>

              {/* Nombres y Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre en Estonio</label>
                  <input
                    type="text"
                    value={editingVerbElement.nombre_estonio || ''}
                    onChange={(e) => setEditingVerbElement({ ...editingVerbElement, nombre_estonio: e.target.value })}
                    placeholder="ej: -MA vs -DA Infinitivid"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre en Español</label>
                  <input
                    type="text"
                    value={editingVerbElement.nombre_espanol || ''}
                    onChange={(e) => setEditingVerbElement({ ...editingVerbElement, nombre_espanol: e.target.value })}
                    placeholder="ej: La Dualidad de Infinitivos"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Slug URL</label>
                  <input
                    type="text"
                    value={editingVerbElement.slug || ''}
                    onChange={(e) => setEditingVerbElement({ ...editingVerbElement, slug: e.target.value })}
                    placeholder="ej: ma-da-infinitivid"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none font-mono"
                    required
                  />
                </div>
              </div>

              {/* Pregunta, Desinencia y URL Imagen */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pregunta / Función</label>
                  <input
                    type="text"
                    value={editingVerbElement.pregunta || ''}
                    onChange={(e) => setEditingVerbElement({ ...editingVerbElement, pregunta: e.target.value })}
                    placeholder="ej: Mida teha? (Movimiento vs Deseo)"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Terminación / Sufijo (Pill Badge)</label>
                  <input
                    type="text"
                    value={editingVerbElement.terminacion || ''}
                    onChange={(e) => setEditingVerbElement({ ...editingVerbElement, terminacion: e.target.value })}
                    placeholder="ej: -ma / -da"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">URL Portada Fotográfica</label>
                  <input
                    type="url"
                    value={editingVerbElement.imagen || ''}
                    onChange={(e) => setEditingVerbElement({ ...editingVerbElement, imagen: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Descripción Lingüística</label>
                <textarea
                  rows={2}
                  value={editingVerbElement.descripcion || ''}
                  onChange={(e) => setEditingVerbElement({ ...editingVerbElement, descripcion: e.target.value })}
                  placeholder="Explica la función sintáctica y el uso de este verbo/tiempo..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              {/* Regla de formación */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Regla de Formación</label>
                <textarea
                  rows={2}
                  value={editingVerbElement.regla || ''}
                  onChange={(e) => setEditingVerbElement({ ...editingVerbElement, regla: e.target.value })}
                  placeholder="Fórmulas afirmativa y negativa..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              {/* Ejemplos */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-3">
                <span className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
                  Ejemplos en Contexto Real:
                </span>
                
                {/* Singular */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Singular (Estonio)</label>
                    <input
                      type="text"
                      value={editingVerbElement.ejemplo_singular?.estonio || ''}
                      onChange={(e) => setEditingVerbElement({
                        ...editingVerbElement,
                        ejemplo_singular: { ...editingVerbElement.ejemplo_singular, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Singular (Español)</label>
                    <input
                      type="text"
                      value={editingVerbElement.ejemplo_singular?.espanol || ''}
                      onChange={(e) => setEditingVerbElement({
                        ...editingVerbElement,
                        ejemplo_singular: { ...editingVerbElement.ejemplo_singular, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>

                {/* Plural */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Plural (Estonio)</label>
                    <input
                      type="text"
                      value={editingVerbElement.ejemplo_plural?.estonio || ''}
                      onChange={(e) => setEditingVerbElement({
                        ...editingVerbElement,
                        ejemplo_plural: { ...editingVerbElement.ejemplo_plural, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Plural (Español)</label>
                    <input
                      type="text"
                      value={editingVerbElement.ejemplo_plural?.espanol || ''}
                      onChange={(e) => setEditingVerbElement({
                        ...editingVerbElement,
                        ejemplo_plural: { ...editingVerbElement.ejemplo_plural, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>

                {/* Profesional */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Profesional / IT (Estonio)</label>
                    <input
                      type="text"
                      value={editingVerbElement.ejemplo_profesional?.estonio || ''}
                      onChange={(e) => setEditingVerbElement({
                        ...editingVerbElement,
                        ejemplo_profesional: { ...editingVerbElement.ejemplo_profesional, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Profesional (Español)</label>
                    <input
                      type="text"
                      value={editingVerbElement.ejemplo_profesional?.espanol || ''}
                      onChange={(e) => setEditingVerbElement({
                        ...editingVerbElement,
                        ejemplo_profesional: { ...editingVerbElement.ejemplo_profesional, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Errores frecuentes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Precaución Gramatical / Errores Frecuentes</label>
                <textarea
                  rows={2}
                  value={editingVerbElement.errores_frecuentes || ''}
                  onChange={(e) => setEditingVerbElement({ ...editingVerbElement, errores_frecuentes: e.target.value })}
                  placeholder="ej: Usar -DA tras minema o hakkama..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              {/* Botones de acción */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingVerbElement(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-md transition-all cursor-pointer"
                >
                  <Save size={16} />
                  <span>Guardar Elemento Verbal</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EDITOR DE ELEMENTO DE PRONOMBRES (FASE 3)
          ───────────────────────────────────────────────────────────── */}
      {editingPronounElement && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  ARQUITECTURA PRONOMINAL • ELEMENTO CLASIFICADO
                </span>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingPronounElement.nombre_estonio || 'Nuevo Elemento de Pronombre'}
                </h2>
              </div>
              <button
                onClick={() => setEditingPronounElement(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSavePronounElement} className="p-6 space-y-5">
              {/* Identificadores */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Número (#)</label>
                  <input
                    type="number"
                    value={editingPronounElement.numero}
                    onChange={(e) => setEditingPronounElement({ ...editingPronounElement, numero: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Código Display</label>
                  <input
                    type="text"
                    value={editingPronounElement.codigo_display || ''}
                    onChange={(e) => setEditingPronounElement({ ...editingPronounElement, codigo_display: e.target.value })}
                    placeholder="ej: PRON. #1"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Slug URL</label>
                  <input
                    type="text"
                    value={editingPronounElement.slug}
                    onChange={(e) => setEditingPronounElement({ ...editingPronounElement, slug: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nivel</label>
                  <select
                    value={editingPronounElement.nivel || 'A1'}
                    onChange={(e) => setEditingPronounElement({ ...editingPronounElement, nivel: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                  </select>
                </div>
              </div>

              {/* Nombres */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre en Estonio *</label>
                  <input
                    type="text"
                    value={editingPronounElement.nombre_estonio}
                    onChange={(e) => setEditingPronounElement({ ...editingPronounElement, nombre_estonio: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre en Español *</label>
                  <input
                    type="text"
                    value={editingPronounElement.nombre_espanol}
                    onChange={(e) => setEditingPronounElement({ ...editingPronounElement, nombre_espanol: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Morfología y Filtro */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Categoría / Familia</label>
                  <select
                    value={editingPronounElement.categoria || 'personales'}
                    onChange={(e) => setEditingPronounElement({ ...editingPronounElement, categoria: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  >
                    <option value="personales">Personales (Larga vs Corta)</option>
                    <option value="posesivos_oma">Posesivos y Regla de OMA</option>
                    <option value="demostrativos">Demostrativos e Interrogativos</option>
                    <option value="indefinidos">Indefinidos y Negativos</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pregunta / Función</label>
                  <input
                    type="text"
                    value={editingPronounElement.pregunta}
                    onChange={(e) => setEditingPronounElement({ ...editingPronounElement, pregunta: e.target.value })}
                    placeholder="ej: Kes? Mis? Kelle oma?"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Terminación / Sufijo</label>
                  <input
                    type="text"
                    value={editingPronounElement.terminacion}
                    onChange={(e) => setEditingPronounElement({ ...editingPronounElement, terminacion: e.target.value })}
                    placeholder="ej: ma / mina, oma, see / need"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
              </div>

              {/* Imagen de portada */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">URL de Portada Fotográfica (Unsplash HD)</label>
                <input
                  type="url"
                  value={editingPronounElement.imagen || ''}
                  onChange={(e) => setEditingPronounElement({ ...editingPronounElement, imagen: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono text-slate-600 focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              {/* Descripción & Regla */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Descripción Pedagógica</label>
                <textarea
                  rows={3}
                  value={editingPronounElement.descripcion}
                  onChange={(e) => setEditingPronounElement({ ...editingPronounElement, descripcion: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Regla de Formación o Uso</label>
                <textarea
                  rows={2}
                  value={editingPronounElement.regla || ''}
                  onChange={(e) => setEditingPronounElement({ ...editingPronounElement, regla: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              {/* Ejemplos de Competencias */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 block">
                  Ejemplos en Contexto y Competencias Evaluadas
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Singular (Estonio)</label>
                    <input
                      type="text"
                      value={editingPronounElement.ejemplo_singular?.estonio || ''}
                      onChange={(e) => setEditingPronounElement({
                        ...editingPronounElement,
                        ejemplo_singular: { ...editingPronounElement.ejemplo_singular, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Singular (Español)</label>
                    <input
                      type="text"
                      value={editingPronounElement.ejemplo_singular?.espanol || ''}
                      onChange={(e) => setEditingPronounElement({
                        ...editingPronounElement,
                        ejemplo_singular: { ...editingPronounElement.ejemplo_singular, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Plural / Variante (Estonio)</label>
                    <input
                      type="text"
                      value={editingPronounElement.ejemplo_plural?.estonio || ''}
                      onChange={(e) => setEditingPronounElement({
                        ...editingPronounElement,
                        ejemplo_plural: { ...editingPronounElement.ejemplo_plural, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Plural (Español)</label>
                    <input
                      type="text"
                      value={editingPronounElement.ejemplo_plural?.espanol || ''}
                      onChange={(e) => setEditingPronounElement({
                        ...editingPronounElement,
                        ejemplo_plural: { ...editingPronounElement.ejemplo_plural, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Profesional / Contexto (Estonio)</label>
                    <input
                      type="text"
                      value={editingPronounElement.ejemplo_profesional?.estonio || ''}
                      onChange={(e) => setEditingPronounElement({
                        ...editingPronounElement,
                        ejemplo_profesional: { ...editingPronounElement.ejemplo_profesional, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Profesional (Español)</label>
                    <input
                      type="text"
                      value={editingPronounElement.ejemplo_profesional?.espanol || ''}
                      onChange={(e) => setEditingPronounElement({
                        ...editingPronounElement,
                        ejemplo_profesional: { ...editingPronounElement.ejemplo_profesional, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Errores frecuentes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Precaución Gramatical / Errores Frecuentes</label>
                <textarea
                  rows={2}
                  value={editingPronounElement.errores_frecuentes || ''}
                  onChange={(e) => setEditingPronounElement({ ...editingPronounElement, errores_frecuentes: e.target.value })}
                  placeholder="ej: Confundir tema auto con oma auto..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              {/* Botones de acción */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingPronounElement(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-md transition-all cursor-pointer"
                >
                  <Save size={16} />
                  <span>Guardar Pronombre</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EDITOR DE ELEMENTO DE OBJETO TOTAL VS PARCIAL (SIHITIS)
          ───────────────────────────────────────────────────────────── */}
      {editingObjectElement && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  ARQUITECTURA SINTÁCTICA • OBJETO TOTAL VS PARCIAL (SIHITIS)
                </span>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingObjectElement.nombre_estonio || 'Nuevo Elemento de Objeto'}
                </h2>
              </div>
              <button
                onClick={() => setEditingObjectElement(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveObjectElement} className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Número (#)</label>
                  <input
                    type="number"
                    value={editingObjectElement.numero}
                    onChange={(e) => setEditingObjectElement({ ...editingObjectElement, numero: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Código Display</label>
                  <input
                    type="text"
                    value={editingObjectElement.codigo_display || ''}
                    onChange={(e) => setEditingObjectElement({ ...editingObjectElement, codigo_display: e.target.value })}
                    placeholder="ej: OBJ. #1"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Slug URL</label>
                  <input
                    type="text"
                    value={editingObjectElement.slug}
                    onChange={(e) => setEditingObjectElement({ ...editingObjectElement, slug: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nivel</label>
                  <select
                    value={editingObjectElement.nivel || 'A2'}
                    onChange={(e) => setEditingObjectElement({ ...editingObjectElement, nivel: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre en Estonio *</label>
                  <input
                    type="text"
                    value={editingObjectElement.nombre_estonio}
                    onChange={(e) => setEditingObjectElement({ ...editingObjectElement, nombre_estonio: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre en Español *</label>
                  <input
                    type="text"
                    value={editingObjectElement.nombre_espanol}
                    onChange={(e) => setEditingObjectElement({ ...editingObjectElement, nombre_espanol: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Categoría / Familia</label>
                  <select
                    value={editingObjectElement.categoria || 'parcial'}
                    onChange={(e) => setEditingObjectElement({ ...editingObjectElement, categoria: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  >
                    <option value="parcial">Objeto Parcial (Partitivo)</option>
                    <option value="total">Objeto Total (Genitivo / Nominativo)</option>
                    <option value="algoritmo_aspecto">Contraste Aspectual y Algoritmo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pregunta / Función</label>
                  <input
                    type="text"
                    value={editingObjectElement.pregunta}
                    onChange={(e) => setEditingObjectElement({ ...editingObjectElement, pregunta: e.target.value })}
                    placeholder="ej: Keda? Mida? (En progreso)"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Terminación / Sufijo</label>
                  <input
                    type="text"
                    value={editingObjectElement.terminacion}
                    onChange={(e) => setEditingObjectElement({ ...editingObjectElement, terminacion: e.target.value })}
                    placeholder="ej: Partitiiv (-t / -d)"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">URL de Portada Fotográfica (Unsplash HD)</label>
                <input
                  type="url"
                  value={editingObjectElement.imagen || ''}
                  onChange={(e) => setEditingObjectElement({ ...editingObjectElement, imagen: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono text-slate-600 focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Descripción Pedagógica</label>
                <textarea
                  rows={3}
                  value={editingObjectElement.descripcion}
                  onChange={(e) => setEditingObjectElement({ ...editingObjectElement, descripcion: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Regla de Formación o Uso</label>
                <textarea
                  rows={2}
                  value={editingObjectElement.regla || ''}
                  onChange={(e) => setEditingObjectElement({ ...editingObjectElement, regla: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 block">
                  Ejemplos en Contexto Real
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Singular (Estonio)</label>
                    <input
                      type="text"
                      value={editingObjectElement.ejemplo_singular?.estonio || ''}
                      onChange={(e) => setEditingObjectElement({
                        ...editingObjectElement,
                        ejemplo_singular: { ...editingObjectElement.ejemplo_singular, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Singular (Español)</label>
                    <input
                      type="text"
                      value={editingObjectElement.ejemplo_singular?.espanol || ''}
                      onChange={(e) => setEditingObjectElement({
                        ...editingObjectElement,
                        ejemplo_singular: { ...editingObjectElement.ejemplo_singular, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Plural / Contraste (Estonio)</label>
                    <input
                      type="text"
                      value={editingObjectElement.ejemplo_plural?.estonio || ''}
                      onChange={(e) => setEditingObjectElement({
                        ...editingObjectElement,
                        ejemplo_plural: { ...editingObjectElement.ejemplo_plural, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Plural (Español)</label>
                    <input
                      type="text"
                      value={editingObjectElement.ejemplo_plural?.espanol || ''}
                      onChange={(e) => setEditingObjectElement({
                        ...editingObjectElement,
                        ejemplo_plural: { ...editingObjectElement.ejemplo_plural, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Profesional / IT (Estonio)</label>
                    <input
                      type="text"
                      value={editingObjectElement.ejemplo_profesional?.estonio || ''}
                      onChange={(e) => setEditingObjectElement({
                        ...editingObjectElement,
                        ejemplo_profesional: { ...editingObjectElement.ejemplo_profesional, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Profesional (Español)</label>
                    <input
                      type="text"
                      value={editingObjectElement.ejemplo_profesional?.espanol || ''}
                      onChange={(e) => setEditingObjectElement({
                        ...editingObjectElement,
                        ejemplo_profesional: { ...editingObjectElement.ejemplo_profesional, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Precaución Gramatical / Errores Frecuentes</label>
                <textarea
                  rows={2}
                  value={editingObjectElement.errores_frecuentes || ''}
                  onChange={(e) => setEditingObjectElement({ ...editingObjectElement, errores_frecuentes: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingObjectElement(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-md transition-all cursor-pointer"
                >
                  <Save size={16} />
                  <span>Guardar Elemento</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EDITOR DE ARQUETIPO CLASIFICADO DE DECLINACIÓN
          ───────────────────────────────────────────────────────────── */}
      {editingDeclensionElement && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  ARQUITECTURA MORFOLÓGICA • ARQUETIPO DE DECLINACIÓN
                </span>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingDeclensionElement.nombre_estonio || 'Nuevo Arquetipo de Declinación'}
                </h2>
              </div>
              <button
                onClick={() => setEditingDeclensionElement(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveDeclensionElement} className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Número (#)</label>
                  <input
                    type="number"
                    value={editingDeclensionElement.numero}
                    onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, numero: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Código Display</label>
                  <input
                    type="text"
                    value={editingDeclensionElement.codigo_display || ''}
                    onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, codigo_display: e.target.value })}
                    placeholder="ej: DECL. #1"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Slug URL</label>
                  <input
                    type="text"
                    value={editingDeclensionElement.slug}
                    onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, slug: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nivel</label>
                  <select
                    value={editingDeclensionElement.nivel || 'A1'}
                    onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, nivel: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre en Estonio *</label>
                  <input
                    type="text"
                    value={editingDeclensionElement.nombre_estonio}
                    onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, nombre_estonio: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre en Español *</label>
                  <input
                    type="text"
                    value={editingDeclensionElement.nombre_espanol}
                    onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, nombre_espanol: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Categoría / Familia</label>
                  <select
                    value={editingDeclensionElement.categoria || 'regular'}
                    onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, categoria: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  >
                    <option value="regular">Vocales y Regulares (Maja / Linn)</option>
                    <option value="gradacion">Gradación Consonántica (Astmevaheldus)</option>
                    <option value="cambio_raiz">Cambio de Raíz (-si / -ne)</option>
                    <option value="tecnico_it">Préstamos e IT (Server / Arvuti)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">3 Formas Base / Pregunta</label>
                  <input
                    type="text"
                    value={editingDeclensionElement.pregunta}
                    onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, pregunta: e.target.value })}
                    placeholder="ej: 3 Formas Base: maja • maja • maja (majja)"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Terminación / Sufijo</label>
                  <input
                    type="text"
                    value={editingDeclensionElement.terminacion}
                    onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, terminacion: e.target.value })}
                    placeholder="ej: maja / maja / maja"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">URL de Portada Fotográfica (Unsplash HD)</label>
                <input
                  type="url"
                  value={editingDeclensionElement.imagen || ''}
                  onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, imagen: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono text-slate-600 focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Descripción Pedagógica</label>
                <textarea
                  rows={3}
                  value={editingDeclensionElement.descripcion}
                  onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, descripcion: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Regla de Formación o Derivación</label>
                <textarea
                  rows={2}
                  value={editingDeclensionElement.regla || ''}
                  onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, regla: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 block">
                  Ejemplos en Contexto Real
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Singular (Estonio)</label>
                    <input
                      type="text"
                      value={editingDeclensionElement.ejemplo_singular?.estonio || ''}
                      onChange={(e) => setEditingDeclensionElement({
                        ...editingDeclensionElement,
                        ejemplo_singular: { ...editingDeclensionElement.ejemplo_singular, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Singular (Español)</label>
                    <input
                      type="text"
                      value={editingDeclensionElement.ejemplo_singular?.espanol || ''}
                      onChange={(e) => setEditingDeclensionElement({
                        ...editingDeclensionElement,
                        ejemplo_singular: { ...editingDeclensionElement.ejemplo_singular, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Plural (Estonio)</label>
                    <input
                      type="text"
                      value={editingDeclensionElement.ejemplo_plural?.estonio || ''}
                      onChange={(e) => setEditingDeclensionElement({
                        ...editingDeclensionElement,
                        ejemplo_plural: { ...editingDeclensionElement.ejemplo_plural, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Plural (Español)</label>
                    <input
                      type="text"
                      value={editingDeclensionElement.ejemplo_plural?.espanol || ''}
                      onChange={(e) => setEditingDeclensionElement({
                        ...editingDeclensionElement,
                        ejemplo_plural: { ...editingDeclensionElement.ejemplo_plural, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Oración Profesional / IT (Estonio)</label>
                    <input
                      type="text"
                      value={editingDeclensionElement.ejemplo_profesional?.estonio || ''}
                      onChange={(e) => setEditingDeclensionElement({
                        ...editingDeclensionElement,
                        ejemplo_profesional: { ...editingDeclensionElement.ejemplo_profesional, estonio: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Traducción Profesional (Español)</label>
                    <input
                      type="text"
                      value={editingDeclensionElement.ejemplo_profesional?.espanol || ''}
                      onChange={(e) => setEditingDeclensionElement({
                        ...editingDeclensionElement,
                        ejemplo_profesional: { ...editingDeclensionElement.ejemplo_profesional, espanol: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Precaución Gramatical / Errores Frecuentes</label>
                <textarea
                  rows={2}
                  value={editingDeclensionElement.errores_frecuentes || ''}
                  onChange={(e) => setEditingDeclensionElement({ ...editingDeclensionElement, errores_frecuentes: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingDeclensionElement(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-md transition-all cursor-pointer"
                >
                  <Save size={16} />
                  <span>Guardar Arquetipo</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EDITOR DE MODELO ESPACIAL
          ───────────────────────────────────────────────────────────── */}
      {editingSpatialWord && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-xs border border-slate-200/80 border border-slate-200 overflow-hidden">
            <div className="bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  TRILOGÍA ESPACIAL KUHU / KUS / KUST
                </span>
                <h2 className="text-xl font-bold text-[#002244]">
                  {editingSpatialWord.palabra_base ? `Modelo: ${editingSpatialWord.palabra_base}` : 'Nuevo Modelo Espacial'}
                </h2>
              </div>
              <button
                onClick={() => setEditingSpatialWord(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!editingSpatialWord.palabra_base) {
                  alert('La palabra base es requerida.');
                  return;
                }
                handleSaveSpatialWord(editingSpatialWord);
              }}
              className="p-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Palabra Base (Estonio)</label>
                  <input
                    type="text"
                    value={editingSpatialWord.palabra_base || ''}
                    onChange={(e) => setEditingSpatialWord({ ...editingSpatialWord, palabra_base: e.target.value })}
                    placeholder="ej: maja"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Traducción (Español)</label>
                  <input
                    type="text"
                    value={editingSpatialWord.traduccion || ''}
                    onChange={(e) => setEditingSpatialWord({ ...editingSpatialWord, traduccion: e.target.value })}
                    placeholder="ej: casa (espacio cerrado)"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Serie / Trilogía</label>
                <select
                  value={editingSpatialWord.tipo || 'interior'}
                  onChange={(e) => setEditingSpatialWord({ ...editingSpatialWord, tipo: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                >
                  <option value="interior">Serie Interior (Sisekohakäänded: -sse / -s / -st)</option>
                  <option value="exterior">Serie Exterior (Väliskohakäänded: -le / -l / -lt)</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div>
                  <label className="block text-[11px] font-bold text-[#0072CE] uppercase mb-1">KUHU? (¿A dónde?)</label>
                  <input
                    type="text"
                    value={editingSpatialWord.kuhu || ''}
                    onChange={(e) => setEditingSpatialWord({ ...editingSpatialWord, kuhu: e.target.value })}
                    placeholder="ej: majja (majasse)"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono font-bold text-[#0072CE] focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#002244] uppercase mb-1">KUS? (¿En dónde?)</label>
                  <input
                    type="text"
                    value={editingSpatialWord.kus || ''}
                    onChange={(e) => setEditingSpatialWord({ ...editingSpatialWord, kus: e.target.value })}
                    placeholder="ej: majas"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono font-bold text-[#002244] focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">KUST? (¿De dónde?)</label>
                  <input
                    type="text"
                    value={editingSpatialWord.kust || ''}
                    onChange={(e) => setEditingSpatialWord({ ...editingSpatialWord, kust: e.target.value })}
                    placeholder="ej: majast"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-700 focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nota Morfológica / Excepción</label>
                <input
                  type="text"
                  value={editingSpatialWord.nota || ''}
                  onChange={(e) => setEditingSpatialWord({ ...editingSpatialWord, nota: e.target.value })}
                  placeholder="ej: Usa forma corta de illativo: majja."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:border-[#0072CE] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingSpatialWord(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-md"
                >
                  <Save size={16} />
                  <span>Guardar Modelo</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EDITOR DE MODELO VERBAL
          ───────────────────────────────────────────────────────────── */}
      {editingVerbModel && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-xs border border-slate-200/80 border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  CONFIGURACIÓN DE VERBO MODELO
                </span>
                <h2 className="text-xl font-bold text-[#002244]">
                  {editingVerbModel.infinitivo_ma ? `${editingVerbModel.infinitivo_ma} / ${editingVerbModel.infinitivo_da}` : 'Nuevo Verbo Modelo'}
                </h2>
              </div>
              <button
                onClick={() => setEditingVerbModel(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!editingVerbModel.infinitivo_ma || !editingVerbModel.infinitivo_da) {
                  alert('Los dos infinitivos (-ma y -da) son requeridos.');
                  return;
                }
                handleSaveVerbModel(editingVerbModel);
              }}
              className="p-6 space-y-6"
            >
              {/* Infinitivos y Significado */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Infinitivo -MA</label>
                  <input
                    type="text"
                    value={editingVerbModel.infinitivo_ma || ''}
                    onChange={(e) => setEditingVerbModel({ ...editingVerbModel, infinitivo_ma: e.target.value })}
                    placeholder="ej: elama"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold text-[#002244] focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Infinitivo -DA</label>
                  <input
                    type="text"
                    value={editingVerbModel.infinitivo_da || ''}
                    onChange={(e) => setEditingVerbModel({ ...editingVerbModel, infinitivo_da: e.target.value })}
                    placeholder="ej: elada"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold text-[#0072CE] focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Traducción (Español)</label>
                  <input
                    type="text"
                    value={editingVerbModel.traduccion || ''}
                    onChange={(e) => setEditingVerbModel({ ...editingVerbModel, traduccion: e.target.value })}
                    placeholder="ej: vivir"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tipo Morfológico</label>
                  <input
                    type="text"
                    value={editingVerbModel.tipo || ''}
                    onChange={(e) => setEditingVerbModel({ ...editingVerbModel, tipo: e.target.value })}
                    placeholder="ej: regular_vocal"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:border-[#0072CE] focus:outline-none"
                  />
                </div>
              </div>

              {/* Presente */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                <span className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE] mb-2">
                  1. Formas del Presente (Olevik):
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {['ma', 'sa', 'ta', 'me', 'te', 'nad'].map((p) => (
                    <div key={p}>
                      <label className="block text-[10px] font-bold uppercase text-slate-500">{p}:</label>
                      <input
                        type="text"
                        value={editingVerbModel.presente?.[p] || ''}
                        onChange={(e) => setEditingVerbModel({
                          ...editingVerbModel,
                          presente: { ...(editingVerbModel.presente || {}), [p]: e.target.value }
                        })}
                        className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs font-mono font-bold"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-2">
                  <label className="block text-[10px] font-bold uppercase text-slate-500">Negativo Presente (ei ...):</label>
                  <input
                    type="text"
                    value={editingVerbModel.presente?.negativo || ''}
                    onChange={(e) => setEditingVerbModel({
                      ...editingVerbModel,
                      presente: { ...(editingVerbModel.presente || {}), negativo: e.target.value }
                    })}
                    placeholder="ej: ei ela"
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs font-mono text-rose-600 font-bold"
                  />
                </div>
              </div>

              {/* Pasado */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                <span className="block text-xs font-mono font-bold uppercase tracking-wider text-[#002244] mb-2">
                  2. Formas del Pasado Simple (Lihtminevik):
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {['ma', 'sa', 'ta', 'me', 'te', 'nad'].map((p) => (
                    <div key={p}>
                      <label className="block text-[10px] font-bold uppercase text-slate-500">{p}:</label>
                      <input
                        type="text"
                        value={editingVerbModel.pasado?.[p] || ''}
                        onChange={(e) => setEditingVerbModel({
                          ...editingVerbModel,
                          pasado: { ...(editingVerbModel.pasado || {}), [p]: e.target.value }
                        })}
                        className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs font-mono font-bold"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-2">
                  <label className="block text-[10px] font-bold uppercase text-slate-500">Negativo Pasado (ei ...nud):</label>
                  <input
                    type="text"
                    value={editingVerbModel.pasado?.negativo || ''}
                    onChange={(e) => setEditingVerbModel({
                      ...editingVerbModel,
                      pasado: { ...(editingVerbModel.pasado || {}), negativo: e.target.value }
                    })}
                    placeholder="ej: ei elanud"
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs font-mono text-rose-600 font-bold"
                  />
                </div>
              </div>

              {/* Impersonal & Condicional */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Impersonal Presente</label>
                  <input
                    type="text"
                    value={editingVerbModel.impersonal?.presente || ''}
                    onChange={(e) => setEditingVerbModel({
                      ...editingVerbModel,
                      impersonal: { ...(editingVerbModel.impersonal || {}), presente: e.target.value }
                    })}
                    placeholder="ej: elatakse"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Impersonal Pasado</label>
                  <input
                    type="text"
                    value={editingVerbModel.impersonal?.pasado || ''}
                    onChange={(e) => setEditingVerbModel({
                      ...editingVerbModel,
                      impersonal: { ...(editingVerbModel.impersonal || {}), pasado: e.target.value }
                    })}
                    placeholder="ej: elati"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Condicional (-ks)</label>
                  <input
                    type="text"
                    value={editingVerbModel.condicional || ''}
                    onChange={(e) => setEditingVerbModel({ ...editingVerbModel, condicional: e.target.value })}
                    placeholder="ej: elaks / elaksin"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingVerbModel(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-md"
                >
                  <Save size={16} />
                  <span>Guardar Verbo</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDITOR DE UNIDAD SINTÁCTICA */}
      {editingSyntaxElement && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xs border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  ESTRUCTURA, POSESIÓN Y SINTAXIS
                </span>
                <h2 className="text-xl font-bold text-[#002244]">
                  {editingSyntaxElement.nombre_estonio || 'Nueva Unidad Sintáctica'}
                </h2>
              </div>
              <button
                onClick={() => setEditingSyntaxElement(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveSyntaxElement} className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Código Display</label>
                  <input
                    type="text"
                    value={editingSyntaxElement.codigo_display || ''}
                    onChange={(e) => setEditingSyntaxElement({ ...editingSyntaxElement, codigo_display: e.target.value })}
                    placeholder="ej: SINT. #1"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Slug URL</label>
                  <input
                    type="text"
                    value={editingSyntaxElement.slug || ''}
                    onChange={(e) => setEditingSyntaxElement({ ...editingSyntaxElement, slug: e.target.value.toLowerCase().trim() })}
                    placeholder="ej: sonajarg-v2-reegel"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nivel MCER</label>
                  <select
                    value={editingSyntaxElement.nivel || 'A1'}
                    onChange={(e) => setEditingSyntaxElement({ ...editingSyntaxElement, nivel: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm"
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                    <option value="C1">C1</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Título en Estonio</label>
                  <input
                    type="text"
                    value={editingSyntaxElement.nombre_estonio || ''}
                    onChange={(e) => setEditingSyntaxElement({ ...editingSyntaxElement, nombre_estonio: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Título en Español</label>
                  <input
                    type="text"
                    value={editingSyntaxElement.nombre_espanol || ''}
                    onChange={(e) => setEditingSyntaxElement({ ...editingSyntaxElement, nombre_espanol: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pregunta Rectora</label>
                  <input
                    type="text"
                    value={editingSyntaxElement.pregunta || ''}
                    onChange={(e) => setEditingSyntaxElement({ ...editingSyntaxElement, pregunta: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Fórmula / Terminación</label>
                  <input
                    type="text"
                    value={editingSyntaxElement.terminacion || ''}
                    onChange={(e) => setEditingSyntaxElement({ ...editingSyntaxElement, terminacion: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono font-bold text-[#0072CE]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Categoría</label>
                  <select
                    value={editingSyntaxElement.categoria || 'orden_oracional'}
                    onChange={(e) => setEditingSyntaxElement({ ...editingSyntaxElement, categoria: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm"
                  >
                    <option value="orden_oracional">Orden Oracional y Marco Verbal</option>
                    <option value="posesion_numeros">Posesión (Mul on) y Números</option>
                    <option value="adjetivos_comparacion">Adjetivos y Comparación</option>
                    <option value="conectores_subordinadas">Conectores y Subordinadas</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Descripción Pedagógica</label>
                <textarea
                  rows={2}
                  value={editingSyntaxElement.descripcion || ''}
                  onChange={(e) => setEditingSyntaxElement({ ...editingSyntaxElement, descripcion: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Regla Estructural</label>
                <textarea
                  rows={2}
                  value={editingSyntaxElement.regla || ''}
                  onChange={(e) => setEditingSyntaxElement({ ...editingSyntaxElement, regla: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Precaución / Errores Frecuentes</label>
                <textarea
                  rows={2}
                  value={editingSyntaxElement.errores_frecuentes || ''}
                  onChange={(e) => setEditingSyntaxElement({ ...editingSyntaxElement, errores_frecuentes: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingSyntaxElement(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0072CE] hover:bg-[#005ba3] shadow-md"
                >
                  <Save size={16} />
                  <span>Guardar Unidad Sintáctica</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminGramatica;
