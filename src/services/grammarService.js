import { supabase } from '../lib/supabase';
import { 
  ESTONIAN_CASES, GRAMMAR_THEMES, DECLENSION_PATTERNS, 
  LOCAL_CASES_DATA, LOCAL_CASES_CLASSIFIED_ELEMENTS,
  VERB_SYSTEM_DATA, VERB_SYSTEM_CLASSIFIED_ELEMENTS,
  PRONOUNS_POSSESSIVES_DATA, PRONOUNS_CLASSIFIED_ELEMENTS,
  OBJECT_RULES_DATA, OBJECT_CLASSIFIED_ELEMENTS,
  DECLENSION_CLASSIFIED_ELEMENTS,
  SYNTAX_STRUCTURE_DATA, SYNTAX_CLASSIFIED_ELEMENTS
} from '../data/grammarData';

const CASES_STORAGE_KEY = 'keeleleek_grammar_cases_v2';
const THEMES_STORAGE_KEY = 'keeleleek_grammar_themes_v2';
const DECLENSIONS_STORAGE_KEY = 'keeleleek_grammar_declensions_v4';
const DECLENSIONS_CLASSIFIED_KEY = 'keeleleek_grammar_declensions_classified_v3';
const LOCAL_CASES_STORAGE_KEY = 'keeleleek_grammar_local_cases_v3';
const LOCAL_CASES_CLASSIFIED_KEY = 'keeleleek_grammar_local_classified_v3';
const VERB_SYSTEM_STORAGE_KEY = 'keeleleek_grammar_verb_system_v3';
const VERB_SYSTEM_CLASSIFIED_KEY = 'keeleleek_grammar_verbs_classified_v3';
const PRONOUNS_STORAGE_KEY = 'keeleleek_grammar_pronouns_v3';
const PRONOUNS_CLASSIFIED_KEY = 'keeleleek_grammar_pronouns_classified_v3';
const OBJECT_RULES_STORAGE_KEY = 'keeleleek_grammar_object_rules_v3';
const OBJECT_CLASSIFIED_KEY = 'keeleleek_grammar_object_classified_v3';
const SYNTAX_STRUCTURE_STORAGE_KEY = 'keeleleek_grammar_syntax_structure_v1';
const SYNTAX_CLASSIFIED_KEY = 'keeleleek_grammar_syntax_classified_v1';

// Helpers para almacenamiento local seguro (soporta tanto Arrays como Objetos)
function getLocalItem(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(fallback)) {
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
    }
    if (parsed && typeof parsed === 'object' && Object.keys(parsed).length > 0) {
      return parsed;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

function setLocalItem(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    window.dispatchEvent(new Event('storage'));
  } catch (err) {
    console.warn(`Error guardando en localStorage [${key}]:`, err);
  }
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function isValidUUID(val) {
  return typeof val === 'string' && UUID_REGEX.test(val);
}

export const grammarService = {
  // ─────────────────────────────────────────────────────────────
  // 1. CASOS GRAMATICALES (14 Casos del Estonio)
  // ─────────────────────────────────────────────────────────────
  async getAllCases() {
    try {
      const { data, error } = await supabase
        .from('casos_gramaticales')
        .select('*')
        .order('numero', { ascending: true });

      if (!error && data && data.length > 0) {
        // Cachear en local
        setLocalItem(CASES_STORAGE_KEY, data);
        return data;
      }
    } catch (err) {
      console.warn('Supabase casos_gramaticales fallback:', err.message);
    }
    return getLocalItem(CASES_STORAGE_KEY, ESTONIAN_CASES);
  },

  async getGrammarCases() {
    return this.getAllCases();
  },

  async getCaseBySlug(slug) {
    if (!slug) return null;
    const cleanSlug = String(slug).toLowerCase().trim();

    try {
      const { data, error } = await supabase
        .from('casos_gramaticales')
        .select('*')
        .eq('slug', cleanSlug)
        .maybeSingle();

      if (!error && data) return data;
    } catch (err) {
      console.warn(`Supabase getCaseBySlug(${slug}) fallback:`, err.message);
    }

    const all = await this.getAllCases();
    const foundInCases = all.find(c => c.slug === cleanSlug || String(c.numero) === cleanSlug);
    if (foundInCases) return foundInCases;

    const classified = await this.getLocalCasesClassified();
    const foundInClassified = classified.find(c => c.slug === cleanSlug || String(c.numero) === cleanSlug);
    if (foundInClassified) return foundInClassified;

    const verbsClassified = await this.getVerbSystemClassified();
    const foundInVerbs = verbsClassified.find(c => c.slug === cleanSlug || String(c.numero) === cleanSlug);
    if (foundInVerbs) return foundInVerbs;

    const pronounsClassified = await this.getPronounsClassified();
    const foundInPronouns = pronounsClassified.find(c => c.slug === cleanSlug || String(c.numero) === cleanSlug || String(c.id) === cleanSlug);
    if (foundInPronouns) return foundInPronouns;

    const objectClassified = await this.getObjectClassified();
    const foundInObject = objectClassified.find(c => c.slug === cleanSlug || String(c.numero) === cleanSlug || String(c.id) === cleanSlug);
    if (foundInObject) return foundInObject;

    const declensionClassified = await this.getDeclensionClassified();
    const foundInDeclensions = declensionClassified.find(c => c.slug === cleanSlug || String(c.numero) === cleanSlug || String(c.id) === cleanSlug);
    if (foundInDeclensions) return foundInDeclensions;

    const syntaxClassified = await this.getSyntaxClassified();
    const foundInSyntax = syntaxClassified.find(c => c.slug === cleanSlug || String(c.numero) === cleanSlug || String(c.id) === cleanSlug);
    if (foundInSyntax) return foundInSyntax;

    return null;
  },

  async saveCase(caseData) {
    const current = getLocalItem(CASES_STORAGE_KEY, ESTONIAN_CASES);
    let updatedList;
    const index = current.findIndex(c => c.slug === caseData.slug || c.id === caseData.id);

    const fullRecord = {
      ...caseData,
      id: caseData.id || `case-${Date.now()}`,
      updated_at: new Date().toISOString()
    };

    if (index >= 0) {
      updatedList = current.map((c, idx) => idx === index ? { ...c, ...fullRecord } : c);
    } else {
      updatedList = [...current, fullRecord].sort((a, b) => (a.numero || 99) - (b.numero || 99));
    }
    setLocalItem(CASES_STORAGE_KEY, updatedList);

    // Intentar sincronizar con Supabase alineando esquema casos_gramaticales
    try {
      const dbPayload = {
        slug: fullRecord.slug,
        numero: fullRecord.numero || 1,
        orden: fullRecord.numero || 1,
        nombre: fullRecord.nombre_estonio || fullRecord.nombre || fullRecord.slug,
        abreviatura: (fullRecord.nombre_estonio || fullRecord.slug || 'CAS').slice(0, 4).toUpperCase(),
        funcion: fullRecord.descripcion || fullRecord.nombre_espanol || 'Caso gramatical estonio',
        nombre_estonio: fullRecord.nombre_estonio || '',
        nombre_espanol: fullRecord.nombre_espanol || '',
        pregunta: fullRecord.pregunta || '',
        terminacion: fullRecord.terminacion || '',
        terminacion_tipica: fullRecord.terminacion || '',
        categoria: fullRecord.categoria || 'gramatical',
        nivel: fullRecord.nivel || 'A1',
        descripcion: fullRecord.descripcion || '',
        regla: fullRecord.regla || '',
        ejemplo_singular: fullRecord.ejemplo_singular || null,
        ejemplo_plural: fullRecord.ejemplo_plural || null,
        ejemplo_profesional: fullRecord.ejemplo_profesional || null,
        errores_frecuentes: fullRecord.errores_frecuentes || '',
        imagen: fullRecord.imagen || '',
        updated_at: fullRecord.updated_at
      };
      if (isValidUUID(fullRecord.id)) {
        dbPayload.id = fullRecord.id;
      }

      const { data, error } = await supabase
        .from('casos_gramaticales')
        .upsert(dbPayload, { onConflict: 'slug' })
        .select();

      if (!error && data && data.length > 0) {
        return { ...fullRecord, ...data[0] };
      }
    } catch (err) {
      console.warn('Supabase saveCase offline fallback:', err.message);
    }

    return fullRecord;
  },

  async deleteCase(idOrSlug) {
    const current = getLocalItem(CASES_STORAGE_KEY, ESTONIAN_CASES);
    const updated = current.filter(c => c.id !== idOrSlug && c.slug !== idOrSlug);
    setLocalItem(CASES_STORAGE_KEY, updated);

    try {
      const query = supabase.from('casos_gramaticales').delete();
      if (isValidUUID(idOrSlug)) {
        await query.or(`id.eq.${idOrSlug},slug.eq.${idOrSlug}`);
      } else {
        await query.eq('slug', String(idOrSlug));
      }
    } catch (err) {
      console.warn('Supabase deleteCase offline fallback:', err.message);
    }
    return true;
  },

  resetCasesToDefault() {
    setLocalItem(CASES_STORAGE_KEY, ESTONIAN_CASES);
    return ESTONIAN_CASES;
  },

  // ─────────────────────────────────────────────────────────────
  // 2. TEMAS Y REGLAS GRAMATICALES
  // ─────────────────────────────────────────────────────────────
  async getThemes(level = null) {
    try {
      let query = supabase
        .from('reglas_gramaticales')
        .select('*')
        .order('nivel', { ascending: true });

      if (level) {
        query = query.eq('nivel', level);
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        const systemSlugs = [
          'trilogia-casos-locales',
          'elementos-casos-locales-clasificados',
          'sistema-verbal-tiempos',
          'elementos-sistema-verbal-clasificados',
          'pronombres-posesivos-oma',
          'elementos-pronombres-clasificados',
          'objeto-total-vs-parcial',
          'elementos-objeto-clasificados',
          'elementos-declinacion-clasificados'
        ];
        const themeRows = data
          .filter(r => !systemSlugs.includes(r.slug))
          .map(r => ({
            ...r,
            title: r.title || r.nombre,
            level: r.nivel || r.level || 'A1',
            category: r.categoria || r.category || 'general',
            description: r.descripcion || r.summary || '',
            summary: r.summary || r.descripcion || '',
            topics: Array.isArray(r.tables?.topics) ? r.tables.topics : (Array.isArray(r.topics) ? r.topics : [])
          }));
        if (themeRows.length > 0) {
          setLocalItem(THEMES_STORAGE_KEY, themeRows);
          return themeRows;
        }
      }
    } catch (err) {
      console.warn('Supabase reglas_gramaticales fallback:', err.message);
    }

    const all = getLocalItem(THEMES_STORAGE_KEY, GRAMMAR_THEMES);
    if (level) {
      return all.filter(t => (t.level || t.nivel) === level);
    }
    return all;
  },

  async saveTheme(themeData) {
    const current = getLocalItem(THEMES_STORAGE_KEY, GRAMMAR_THEMES);
    let updatedList;
    const index = current.findIndex(t => t.id === themeData.id || (themeData.slug && t.slug === themeData.slug));

    const cleanSlug = themeData.slug || `tema_${Date.now()}`;
    const fullRecord = {
      ...themeData,
      id: themeData.id || `theme-${Date.now()}`,
      slug: cleanSlug,
      updated_at: new Date().toISOString()
    };

    if (index >= 0) {
      updatedList = current.map((t, idx) => idx === index ? { ...t, ...fullRecord } : t);
    } else {
      updatedList = [...current, fullRecord];
    }
    setLocalItem(THEMES_STORAGE_KEY, updatedList);

    try {
      const dbPayload = {
        slug: cleanSlug,
        nombre: fullRecord.title || fullRecord.nombre || cleanSlug,
        title: fullRecord.title || fullRecord.nombre || cleanSlug,
        descripcion: fullRecord.description || fullRecord.summary || fullRecord.title || 'Regla teórica del estonio',
        summary: fullRecord.summary || fullRecord.description || '',
        explicacion_detallada: fullRecord.description || '',
        nivel: fullRecord.level || fullRecord.nivel || 'A1',
        categoria: fullRecord.category || fullRecord.categoria || 'regla_teorica',
        tables: { topics: fullRecord.topics || [] },
        updated_at: fullRecord.updated_at
      };
      if (isValidUUID(fullRecord.id)) {
        dbPayload.id = fullRecord.id;
      }

      const { data, error } = await supabase
        .from('reglas_gramaticales')
        .upsert(dbPayload, { onConflict: 'slug' })
        .select();

      if (!error && data && data.length > 0) {
        return { ...fullRecord, ...data[0] };
      }
    } catch (err) {
      console.warn('Supabase saveTheme offline fallback:', err.message);
    }

    return fullRecord;
  },

  async deleteTheme(id) {
    const current = getLocalItem(THEMES_STORAGE_KEY, GRAMMAR_THEMES);
    const target = current.find(t => t.id === id || t.slug === id);
    const updated = current.filter(t => t.id !== id && t.slug !== id);
    setLocalItem(THEMES_STORAGE_KEY, updated);

    try {
      if (isValidUUID(id)) {
        await supabase.from('reglas_gramaticales').delete().eq('id', id);
      } else if (target?.slug) {
        await supabase.from('reglas_gramaticales').delete().eq('slug', target.slug);
      }
    } catch (err) {
      console.warn('Supabase deleteTheme offline fallback:', err.message);
    }
    return true;
  },

  resetThemesToDefault() {
    setLocalItem(THEMES_STORAGE_KEY, GRAMMAR_THEMES);
    return GRAMMAR_THEMES;
  },

  // ─────────────────────────────────────────────────────────────
  // 3. TABLAS DE DECLINACIÓN (Patrones de Palabras)
  // ─────────────────────────────────────────────────────────────
  async getDeclensionPatterns() {
    try {
      const { data, error } = await supabase
        .from('tablas_declinacion')
        .select('*')
        .order('palabra_base', { ascending: true });

      if (!error && data && data.length > 0) {
        setLocalItem(DECLENSIONS_STORAGE_KEY, data);
        return data;
      }
    } catch (err) {
      console.warn('Supabase tablas_declinacion fallback:', err.message);
    }
    return getLocalItem(DECLENSIONS_STORAGE_KEY, DECLENSION_PATTERNS);
  },

  async saveDeclensionPattern(patternData) {
    const current = getLocalItem(DECLENSIONS_STORAGE_KEY, DECLENSION_PATTERNS);
    let updatedList;
    const index = current.findIndex(p => p.id === patternData.id || p.palabra_base === patternData.palabra_base);

    const fullRecord = {
      ...patternData,
      id: patternData.id || `decl-${Date.now()}`,
      updated_at: new Date().toISOString()
    };

    if (index >= 0) {
      updatedList = current.map((p, idx) => idx === index ? { ...p, ...fullRecord } : p);
    } else {
      updatedList = [...current, fullRecord];
    }
    setLocalItem(DECLENSIONS_STORAGE_KEY, updatedList);

    try {
      const dbPayload = {
        palabra_base: fullRecord.palabra_base,
        traduccion_espanol: fullRecord.traduccion_espanol || '',
        tipo_palabra: fullRecord.tipo_palabra || 'sustantivo',
        nivel: fullRecord.nivel || 'A1',
        declinaciones: fullRecord.declinaciones || [],
        notas: fullRecord.notas || '',
        updated_at: fullRecord.updated_at
      };
      if (isValidUUID(fullRecord.id)) {
        dbPayload.id = fullRecord.id;
      }

      const { data, error } = await supabase
        .from('tablas_declinacion')
        .upsert(dbPayload)
        .select();

      if (!error && data && data.length > 0) {
        return { ...fullRecord, ...data[0] };
      }
    } catch (err) {
      console.warn('Supabase saveDeclensionPattern offline fallback:', err.message);
    }

    return fullRecord;
  },

  async deleteDeclensionPattern(id) {
    const current = getLocalItem(DECLENSIONS_STORAGE_KEY, DECLENSION_PATTERNS);
    const target = current.find(p => p.id === id);
    const updated = current.filter(p => p.id !== id);
    setLocalItem(DECLENSIONS_STORAGE_KEY, updated);

    try {
      if (isValidUUID(id)) {
        await supabase.from('tablas_declinacion').delete().eq('id', id);
      } else if (target?.palabra_base) {
        await supabase.from('tablas_declinacion').delete().eq('palabra_base', target.palabra_base);
      }
    } catch (err) {
      console.warn('Supabase deleteDeclensionPattern offline fallback:', err.message);
    }
    return true;
  },

  resetDeclensionPatternsToDefault() {
    setLocalItem(DECLENSIONS_STORAGE_KEY, DECLENSION_PATTERNS);
    return DECLENSION_PATTERNS;
  },

  // ─────────────────────────────────────────────────────────────
  // 4. GUÍA DE CASOS LOCALES (Trilogía Interior vs Exterior)
  // ─────────────────────────────────────────────────────────────
  async getLocalCasesData() {
    try {
      const { data, error } = await supabase
        .from('reglas_gramaticales')
        .select('*')
        .eq('slug', 'trilogia-casos-locales')
        .maybeSingle();

      if (!error && data && data.tables) {
        setLocalItem(LOCAL_CASES_STORAGE_KEY, data.tables);
        return data.tables;
      }
    } catch (err) {
      console.warn('Supabase getLocalCasesData fallback:', err.message);
    }
    return getLocalItem(LOCAL_CASES_STORAGE_KEY, LOCAL_CASES_DATA);
  },

  async saveLocalCasesData(data) {
    setLocalItem(LOCAL_CASES_STORAGE_KEY, data);

    try {
      await supabase
        .from('reglas_gramaticales')
        .upsert({
          slug: 'trilogia-casos-locales',
          nombre: 'Trilogía de Casos Locales (Interiores y Exteriores)',
          title: 'Trilogía de Casos Locales (Interiores y Exteriores)',
          descripcion: 'Guía interactiva de Kuhu?, Kus? y Kust? con serie interior y exterior.',
          categoria: 'casos_locales',
          nivel: 'A2',
          summary: 'Guía interactiva de Kuhu?, Kus? y Kust? con serie interior y exterior.',
          tables: data,
          updated_at: new Date().toISOString()
        }, { onConflict: 'slug' });
    } catch (err) {
      console.warn('Supabase saveLocalCasesData offline fallback:', err.message);
    }

    return data;
  },

  resetLocalCasesData() {
    setLocalItem(LOCAL_CASES_STORAGE_KEY, LOCAL_CASES_DATA);
    return LOCAL_CASES_DATA;
  },

  // Elementos Clasificados de Casos Locales (Kohakäänded)
  async getLocalCasesClassified() {
    try {
      const { data, error } = await supabase
        .from('reglas_gramaticales')
        .select('*')
        .eq('slug', 'elementos-casos-locales-clasificados')
        .maybeSingle();

      if (!error && data && data.tables && Array.isArray(data.tables) && data.tables.length > 0) {
        setLocalItem(LOCAL_CASES_CLASSIFIED_KEY, data.tables);
        return data.tables;
      }
    } catch (err) {
      console.warn('Supabase getLocalCasesClassified fallback:', err.message);
    }
    return getLocalItem(LOCAL_CASES_CLASSIFIED_KEY, LOCAL_CASES_CLASSIFIED_ELEMENTS);
  },

  async saveLocalCasesClassified(elements) {
    setLocalItem(LOCAL_CASES_CLASSIFIED_KEY, elements);

    try {
      await supabase
        .from('reglas_gramaticales')
        .upsert({
          slug: 'elementos-casos-locales-clasificados',
          nombre: 'Elementos Clasificados: Casos Locales (Kohakäänded)',
          title: 'Elementos Clasificados: Casos Locales (Kohakäänded)',
          descripcion: '8 elementos clasificados con portadas, terminaciones, reglas y competencias.',
          categoria: 'casos_locales',
          nivel: 'A1-B1',
          summary: '8 elementos clasificados con portadas, terminaciones, reglas y competencias.',
          tables: elements,
          updated_at: new Date().toISOString()
        }, { onConflict: 'slug' });
    } catch (err) {
      console.warn('Supabase saveLocalCasesClassified offline fallback:', err.message);
    }

    return elements;
  },

  async saveLocalCaseClassifiedItem(item) {
    const list = await this.getLocalCasesClassified();
    const idx = list.findIndex(c => c.slug === item.slug || c.id === item.id);
    let updated;
    if (idx >= 0) {
      updated = list.map((c, i) => i === idx ? { ...c, ...item } : c);
    } else {
      updated = [...list, { ...item, id: item.id || Date.now() }];
    }
    return this.saveLocalCasesClassified(updated);
  },

  async deleteLocalCaseClassifiedItem(slugOrId) {
    const list = await this.getLocalCasesClassified();
    const updated = list.filter(c => c.slug !== slugOrId && c.id !== slugOrId);
    return this.saveLocalCasesClassified(updated);
  },

  // ─────────────────────────────────────────────────────────────
  // 5. SISTEMA VERBAL Y TIEMPOS (-ma, -da, Negación, Tiempos)
  // ─────────────────────────────────────────────────────────────
  async getVerbSystemData() {
    try {
      const { data, error } = await supabase
        .from('reglas_gramaticales')
        .select('*')
        .eq('slug', 'sistema-verbal-tiempos')
        .maybeSingle();

      if (!error && data && data.tables) {
        setLocalItem(VERB_SYSTEM_STORAGE_KEY, data.tables);
        return data.tables;
      }
    } catch (err) {
      console.warn('Supabase getVerbSystemData fallback:', err.message);
    }
    return getLocalItem(VERB_SYSTEM_STORAGE_KEY, VERB_SYSTEM_DATA);
  },

  async saveVerbSystemData(data) {
    setLocalItem(VERB_SYSTEM_STORAGE_KEY, data);

    try {
      await supabase
        .from('reglas_gramaticales')
        .upsert({
          slug: 'sistema-verbal-tiempos',
          nombre: 'Sistema Verbal y Tiempos (-ma, -da, Negación, Impersonal)',
          title: 'Sistema Verbal y Tiempos (-ma, -da, Negación, Impersonal)',
          descripcion: 'Guía de infinitivos, conjugación en presente y pasado, negación con ei/pole e impersonal.',
          categoria: 'verbos',
          nivel: 'A1-B1',
          summary: 'Guía de infinitivos, conjugación en presente y pasado, negación con ei/pole e impersonal.',
          tables: data,
          updated_at: new Date().toISOString()
        }, { onConflict: 'slug' });
    } catch (err) {
      console.warn('Supabase saveVerbSystemData offline fallback:', err.message);
    }

    return data;
  },

  resetVerbSystemData() {
    setLocalItem(VERB_SYSTEM_STORAGE_KEY, VERB_SYSTEM_DATA);
    return VERB_SYSTEM_DATA;
  },

  // Elementos Clasificados de Arquitectura Verbal (Tegusõnad)
  async getVerbSystemClassified() {
    try {
      const { data, error } = await supabase
        .from('reglas_gramaticales')
        .select('*')
        .eq('slug', 'elementos-sistema-verbal-clasificados')
        .maybeSingle();

      if (!error && data && data.tables && Array.isArray(data.tables) && data.tables.length > 0) {
        setLocalItem(VERB_SYSTEM_CLASSIFIED_KEY, data.tables);
        return data.tables;
      }
    } catch (err) {
      console.warn('Supabase getVerbSystemClassified fallback:', err.message);
    }
    return getLocalItem(VERB_SYSTEM_CLASSIFIED_KEY, VERB_SYSTEM_CLASSIFIED_ELEMENTS);
  },

  async saveVerbSystemClassified(elements) {
    setLocalItem(VERB_SYSTEM_CLASSIFIED_KEY, elements);

    try {
      await supabase
        .from('reglas_gramaticales')
        .upsert({
          slug: 'elementos-sistema-verbal-clasificados',
          nombre: 'Elementos Clasificados: Sistema Verbal y Tiempos (Tegusõnad)',
          title: 'Elementos Clasificados: Sistema Verbal y Tiempos (Tegusõnad)',
          descripcion: '9 elementos clasificados de arquitectura verbal con portadas, terminaciones, conjugaciones y competencias.',
          categoria: 'verbos',
          nivel: 'A1-B1',
          summary: '9 elementos clasificados de arquitectura verbal con portadas, terminaciones, conjugaciones y competencias.',
          tables: elements,
          updated_at: new Date().toISOString()
        }, { onConflict: 'slug' });
    } catch (err) {
      console.warn('Supabase saveVerbSystemClassified offline fallback:', err.message);
    }

    return elements;
  },

  async saveVerbClassifiedItem(item) {
    const list = await this.getVerbSystemClassified();
    const idx = list.findIndex(c => c.slug === item.slug || c.id === item.id);
    let updated;
    if (idx >= 0) {
      updated = list.map((c, i) => i === idx ? { ...c, ...item } : c);
    } else {
      updated = [...list, { ...item, id: item.id || Date.now() }];
    }
    return this.saveVerbSystemClassified(updated);
  },

  async deleteVerbClassifiedItem(slugOrId) {
    const list = await this.getVerbSystemClassified();
    const updated = list.filter(c => c.slug !== slugOrId && c.id !== slugOrId);
    return this.saveVerbSystemClassified(updated);
  },

  // ─────────────────────────────────────────────────────────────
  // 6. PRONOMBRES Y POSESIVOS (ma/mina, minu vs oma, Demostrativos)
  // ─────────────────────────────────────────────────────────────
  async getPronounsData() {
    try {
      const { data, error } = await supabase
        .from('reglas_gramaticales')
        .select('*')
        .eq('slug', 'pronombres-posesivos-oma')
        .maybeSingle();

      if (!error && data && data.tables) {
        setLocalItem(PRONOUNS_STORAGE_KEY, data.tables);
        return data.tables;
      }
    } catch (err) {
      console.warn('Supabase getPronounsData fallback:', err.message);
    }
    return getLocalItem(PRONOUNS_STORAGE_KEY, PRONOUNS_POSSESSIVES_DATA);
  },

  async savePronounsData(data) {
    setLocalItem(PRONOUNS_STORAGE_KEY, data);

    try {
      await supabase
        .from('reglas_gramaticales')
        .upsert({
          slug: 'pronombres-posesivos-oma',
          nombre: 'Pronombres y Posesivos (ma/mina, minu vs oma)',
          title: 'Pronombres y Posesivos (ma/mina, minu vs oma)',
          descripcion: 'Guía de formas largas vs cortas, declinación de pronombres y el uso de oma.',
          categoria: 'pronombres',
          nivel: 'A1-A2',
          summary: 'Guía de formas largas vs cortas, declinación de pronombres y el uso de oma.',
          tables: data,
          updated_at: new Date().toISOString()
        }, { onConflict: 'slug' });
    } catch (err) {
      console.warn('Supabase savePronounsData offline fallback:', err.message);
    }

    return data;
  },

  resetPronounsData() {
    setLocalItem(PRONOUNS_STORAGE_KEY, PRONOUNS_POSSESSIVES_DATA);
    return PRONOUNS_POSSESSIVES_DATA;
  },

  // Elementos Clasificados de Pronombres y Posesivos (Asesõnad ja Oma)
  async getPronounsClassified() {
    try {
      const { data, error } = await supabase
        .from('reglas_gramaticales')
        .select('*')
        .eq('slug', 'elementos-pronombres-clasificados')
        .maybeSingle();

      if (!error && data && data.tables && Array.isArray(data.tables) && data.tables.length > 0) {
        setLocalItem(PRONOUNS_CLASSIFIED_KEY, data.tables);
        return data.tables;
      }
    } catch (err) {
      console.warn('Supabase getPronounsClassified fallback:', err.message);
    }
    return getLocalItem(PRONOUNS_CLASSIFIED_KEY, PRONOUNS_CLASSIFIED_ELEMENTS);
  },

  async savePronounsClassified(elements) {
    setLocalItem(PRONOUNS_CLASSIFIED_KEY, elements);

    try {
      await supabase
        .from('reglas_gramaticales')
        .upsert({
          slug: 'elementos-pronombres-clasificados',
          nombre: 'Elementos Clasificados: Pronombres y Posesivos (Asesõnad ja Oma)',
          title: 'Elementos Clasificados: Pronombres y Posesivos (Asesõnad ja Oma)',
          descripcion: '6 elementos clasificados con portadas, terminaciones, regla de OMA y competencias.',
          categoria: 'pronombres',
          nivel: 'A1-A2',
          summary: '6 elementos clasificados con portadas, terminaciones, regla de OMA y competencias.',
          tables: elements,
          updated_at: new Date().toISOString()
        }, { onConflict: 'slug' });
    } catch (err) {
      console.warn('Supabase savePronounsClassified offline fallback:', err.message);
    }

    return elements;
  },

  async savePronounClassifiedItem(item) {
    const list = await this.getPronounsClassified();
    const idx = list.findIndex(c => c.slug === item.slug || c.id === item.id);
    let updated;
    if (idx >= 0) {
      updated = list.map((c, i) => i === idx ? { ...c, ...item } : c);
    } else {
      updated = [...list, { ...item, id: item.id || Date.now() }];
    }
    return this.savePronounsClassified(updated);
  },

  async deletePronounClassifiedItem(slugOrId) {
    const list = await this.getPronounsClassified();
    const updated = list.filter(c => c.slug !== slugOrId && c.id !== slugOrId);
    return this.savePronounsClassified(updated);
  },

  // ─────────────────────────────────────────────────────────────
  // 7. OBJETO TOTAL VS PARCIAL (Partitivo / Genitivo / Nominativo)
  // ─────────────────────────────────────────────────────────────
  async getObjectRulesData() {
    try {
      const { data, error } = await supabase
        .from('reglas_gramaticales')
        .select('*')
        .eq('slug', 'objeto-total-vs-parcial')
        .maybeSingle();

      if (!error && data && data.tables) {
        setLocalItem(OBJECT_RULES_STORAGE_KEY, data.tables);
        return data.tables;
      }
    } catch (err) {
      console.warn('Supabase getObjectRulesData fallback:', err.message);
    }
    return getLocalItem(OBJECT_RULES_STORAGE_KEY, OBJECT_RULES_DATA);
  },

  async saveObjectRulesData(data) {
    setLocalItem(OBJECT_RULES_STORAGE_KEY, data);

    try {
      await supabase
        .from('reglas_gramaticales')
        .upsert({
          slug: 'objeto-total-vs-parcial',
          nombre: 'El Objeto en Estonio: Total vs Parcial',
          title: 'El Objeto en Estonio: Total vs Parcial',
          descripcion: 'Árbol de decisión y reglas para Partitivo, Genitivo y Nominativo en el objeto directo.',
          categoria: 'objeto',
          nivel: 'A2-B1',
          summary: 'Árbol de decisión y reglas para Partitivo, Genitivo y Nominativo en el objeto directo.',
          tables: data,
          updated_at: new Date().toISOString()
        }, { onConflict: 'slug' });
    } catch (err) {
      console.warn('Supabase saveObjectRulesData offline fallback:', err.message);
    }

    return data;
  },

  resetObjectRulesData() {
    setLocalItem(OBJECT_RULES_STORAGE_KEY, OBJECT_RULES_DATA);
    return OBJECT_RULES_DATA;
  },

  // Elementos Clasificados del Objeto Total vs Parcial (Sihitis)
  async getObjectClassified() {
    try {
      const { data, error } = await supabase
        .from('reglas_gramaticales')
        .select('*')
        .eq('slug', 'elementos-objeto-clasificados')
        .maybeSingle();

      if (!error && data && data.tables && Array.isArray(data.tables) && data.tables.length > 0) {
        setLocalItem(OBJECT_CLASSIFIED_KEY, data.tables);
        return data.tables;
      }
    } catch (err) {
      console.warn('Supabase getObjectClassified fallback:', err.message);
    }
    return getLocalItem(OBJECT_CLASSIFIED_KEY, OBJECT_CLASSIFIED_ELEMENTS);
  },

  async saveObjectClassified(elements) {
    setLocalItem(OBJECT_CLASSIFIED_KEY, elements);

    try {
      await supabase
        .from('reglas_gramaticales')
        .upsert({
          slug: 'elementos-objeto-clasificados',
          nombre: 'Elementos Clasificados: Objeto Total vs Parcial (Sihitis)',
          title: 'Elementos Clasificados: Objeto Total vs Parcial (Sihitis)',
          descripcion: '7 elementos clasificados de sintaxis del objeto directo estonio.',
          categoria: 'objeto',
          nivel: 'A1-B1',
          summary: '7 elementos clasificados con portadas, fórmulas, reglas y competencias del objeto.',
          tables: elements,
          updated_at: new Date().toISOString()
        }, { onConflict: 'slug' });
    } catch (err) {
      console.warn('Supabase saveObjectClassified offline fallback:', err.message);
    }

    return elements;
  },

  async saveObjectClassifiedItem(item) {
    const list = await this.getObjectClassified();
    const idx = list.findIndex(c => c.slug === item.slug || c.id === item.id);
    let updated;
    if (idx >= 0) {
      updated = list.map((c, i) => i === idx ? { ...c, ...item } : c);
    } else {
      updated = [...list, { ...item, id: item.id || Date.now() }];
    }
    return this.saveObjectClassified(updated);
  },

  async deleteObjectClassifiedItem(slugOrId) {
    const list = await this.getObjectClassified();
    const updated = list.filter(c => c.slug !== slugOrId && c.id !== slugOrId);
    return this.saveObjectClassified(updated);
  },

  // ─────────────────────────────────────────────────────────────
  // 8. ELEMENTOS CLASIFICADOS DE DECLINACIÓN (Käändkonnad ja Tüüpsõnad)
  // ─────────────────────────────────────────────────────────────
  async getDeclensionClassified() {
    try {
      const { data, error } = await supabase
        .from('reglas_gramaticales')
        .select('*')
        .eq('slug', 'elementos-declinacion-clasificados')
        .maybeSingle();

      if (!error && data && data.tables && Array.isArray(data.tables) && data.tables.length > 0) {
        setLocalItem(DECLENSIONS_CLASSIFIED_KEY, data.tables);
        return data.tables;
      }
    } catch (err) {
      console.warn('Supabase getDeclensionClassified fallback:', err.message);
    }
    return getLocalItem(DECLENSIONS_CLASSIFIED_KEY, DECLENSION_CLASSIFIED_ELEMENTS);
  },

  async saveDeclensionClassified(elements) {
    setLocalItem(DECLENSIONS_CLASSIFIED_KEY, elements);

    try {
      await supabase
        .from('reglas_gramaticales')
        .upsert({
          slug: 'elementos-declinacion-clasificados',
          nombre: 'Elementos Clasificados: Patrones y Tablas de Declinación',
          title: 'Elementos Clasificados: Patrones y Tablas de Declinación',
          descripcion: '7 patrones clasificados de declinación y gradación consonántica estonia.',
          categoria: 'declinaciones',
          nivel: 'A1-B1',
          summary: '7 patrones clasificados con portadas, gradación, reglas y competencias.',
          tables: elements,
          updated_at: new Date().toISOString()
        }, { onConflict: 'slug' });
    } catch (err) {
      console.warn('Supabase saveDeclensionClassified offline fallback:', err.message);
    }

    return elements;
  },

  async saveDeclensionClassifiedItem(item) {
    const list = await this.getDeclensionClassified();
    const idx = list.findIndex(c => c.slug === item.slug || c.id === item.id);
    let updated;
    if (idx >= 0) {
      updated = list.map((c, i) => i === idx ? { ...c, ...item } : c);
    } else {
      updated = [...list, { ...item, id: item.id || Date.now() }];
    }
    return this.saveDeclensionClassified(updated);
  },

  async deleteDeclensionClassifiedItem(slugOrId) {
    const list = await this.getDeclensionClassified();
    const updated = list.filter(c => c.slug !== slugOrId && c.id !== slugOrId);
    return this.saveDeclensionClassified(updated);
  },

  // ─────────────────────────────────────────────────────────────
  // 9. ESTRUCTURA DE LA ORACIÓN, POSESIÓN, ADJETIVOS Y NÚMEROS
  // ─────────────────────────────────────────────────────────────
  async getSyntaxStructureData() {
    try {
      const { data, error } = await supabase
        .from('reglas_gramaticales')
        .select('*')
        .eq('slug', 'estructura-oracion-sintaxis-data')
        .maybeSingle();

      if (!error && data && data.tables) {
        setLocalItem(SYNTAX_STRUCTURE_STORAGE_KEY, data.tables);
        return data.tables;
      }
    } catch (err) {
      console.warn('Supabase getSyntaxStructureData fallback:', err.message);
    }
    return getLocalItem(SYNTAX_STRUCTURE_STORAGE_KEY, SYNTAX_STRUCTURE_DATA);
  },

  async saveSyntaxStructureData(data) {
    setLocalItem(SYNTAX_STRUCTURE_STORAGE_KEY, data);

    try {
      await supabase
        .from('reglas_gramaticales')
        .upsert({
          slug: 'estructura-oracion-sintaxis-data',
          nombre: 'Estructura de la Oración, Posesión, Adjetivos y Números',
          title: 'Estructura de la Oración, Posesión, Adjetivos y Números',
          descripcion: 'Regla V2, Marco Verbal, posesión Mul on, comparación de adjetivos y números + partitivo.',
          categoria: 'sintaxis',
          nivel: 'A1-B2',
          summary: 'Regla V2, Marco Verbal, posesión Mul on, comparación de adjetivos y números + partitivo.',
          tables: data,
          updated_at: new Date().toISOString()
        }, { onConflict: 'slug' });
    } catch (err) {
      console.warn('Supabase saveSyntaxStructureData offline fallback:', err.message);
    }

    return data;
  },

  async getSyntaxClassified() {
    try {
      const { data, error } = await supabase
        .from('reglas_gramaticales')
        .select('*')
        .eq('slug', 'elementos-sintaxis-estructura-clasificados')
        .maybeSingle();

      if (!error && data && data.tables && Array.isArray(data.tables) && data.tables.length > 0) {
        setLocalItem(SYNTAX_CLASSIFIED_KEY, data.tables);
        return data.tables;
      }
    } catch (err) {
      console.warn('Supabase getSyntaxClassified fallback:', err.message);
    }
    return getLocalItem(SYNTAX_CLASSIFIED_KEY, SYNTAX_CLASSIFIED_ELEMENTS);
  },

  async saveSyntaxClassified(elements) {
    setLocalItem(SYNTAX_CLASSIFIED_KEY, elements);

    try {
      await supabase
        .from('reglas_gramaticales')
        .upsert({
          slug: 'elementos-sintaxis-estructura-clasificados',
          nombre: 'Elementos Clasificados: Estructura, Posesión y Sintaxis',
          title: 'Elementos Clasificados: Estructura, Posesión y Sintaxis',
          descripcion: '7 elementos clasificados ordenados de A1 a B2 sobre estructura oracional, posesión, números y adjetivos.',
          categoria: 'sintaxis',
          nivel: 'A1-B2',
          summary: '7 elementos clasificados ordenados de A1 a B2 sobre estructura oracional, posesión, números y adjetivos.',
          tables: elements,
          updated_at: new Date().toISOString()
        }, { onConflict: 'slug' });
    } catch (err) {
      console.warn('Supabase saveSyntaxClassified offline fallback:', err.message);
    }

    return elements;
  },

  async saveSyntaxClassifiedItem(item) {
    const list = await this.getSyntaxClassified();
    const idx = list.findIndex(c => c.slug === item.slug || c.id === item.id);
    let updated;
    if (idx >= 0) {
      updated = list.map((c, i) => i === idx ? { ...c, ...item } : c);
    } else {
      updated = [...list, { ...item, id: item.id || Date.now() }];
    }
    return this.saveSyntaxClassified(updated);
  },

  async deleteSyntaxClassifiedItem(slugOrId) {
    const list = await this.getSyntaxClassified();
    const updated = list.filter(c => c.slug !== slugOrId && c.id !== slugOrId);
    return this.saveSyntaxClassified(updated);
  }
};

export default grammarService;





