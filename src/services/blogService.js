import { supabase } from '../lib/supabase';

const BLOG_LOCAL_KEY = 'keeleleek_custom_blog_posts_v1';

const getLocalPosts = () => {
  try {
    const raw = localStorage.getItem(BLOG_LOCAL_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveLocalPosts = (posts) => {
  try {
    localStorage.setItem(BLOG_LOCAL_KEY, JSON.stringify(posts));
  } catch {}
};

export const blogService = {
  // GET ALL POSTS (publicado = true for students, all for admins)
  async getPosts(isAdmin = false) {
    let dbPosts = [];
    try {
      let query = supabase.from('blog_posts').select('*').order('fecha_publicacion', { ascending: false });
      
      if (!isAdmin) {
        query = query.eq('publicado', true);
      }

      const { data, error } = await query;
      if (!error && data) {
        dbPosts = data;
      }
    } catch (err) {
      console.warn('Error fetching blog posts from Supabase, using local cache:', err);
    }

    const localPosts = getLocalPosts();
    const filteredLocal = isAdmin ? localPosts : localPosts.filter(p => p.publicado !== false);

    // Combinar sin duplicar por id o slug (priorizando versión más reciente)
    const mergedMap = new Map();
    [...dbPosts, ...filteredLocal].forEach(p => {
      if (p) mergedMap.set(p.slug || p.id, p);
    });

    return Array.from(mergedMap.values());
  },

  // GET SINGLE POST BY SLUG
  async getPostBySlug(slug) {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();
      
      if (!error && data) return data;
    } catch (err) {
      console.warn('Error fetching post ' + slug + ' from Supabase:', err);
    }

    const localMatch = getLocalPosts().find(p => p.slug === slug || p.id === slug);
    return localMatch || null;
  },

  // SAVE POST (Insert or Update)
  async savePost(post) {
    const { id, ...postData } = post;
    let savedRecord = null;

    try {
      if (id && id.length === 36) {
        // Update
        const { data, error } = await supabase
          .from('blog_posts')
          .update(postData)
          .eq('id', id)
          .select()
          .single();
        if (!error && data) savedRecord = data;
      } else {
        // Insert
        const { data, error } = await supabase
          .from('blog_posts')
          .insert([postData])
          .select()
          .single();
        if (!error && data) savedRecord = data;
      }
    } catch (err) {
      console.warn('Supabase savePost fallback to localStorage:', err);
    }

    // Sincronizar también en localStorage para disponibilidad inmediata
    const recordToStore = savedRecord || { ...postData, id: id || `local-${Date.now()}` };
    const currentLocal = getLocalPosts();
    const existsIdx = currentLocal.findIndex(p => (p.id && p.id === recordToStore.id) || (p.slug && p.slug === recordToStore.slug));
    if (existsIdx >= 0) {
      currentLocal[existsIdx] = recordToStore;
    } else {
      currentLocal.unshift(recordToStore);
    }
    saveLocalPosts(currentLocal);

    return recordToStore;
  },

  // DELETE POST
  async deletePost(id) {
    try {
      await supabase
        .from('blog_posts')
        .delete()
        .eq('id', id);
    } catch (err) {
      console.warn('Supabase deletePost fallback:', err);
    }

    const currentLocal = getLocalPosts().filter(p => p.id !== id && p.slug !== id);
    saveLocalPosts(currentLocal);
    return true;
  }
};
