import { supabase } from '../lib/supabase';

export const blogService = {
  // GET ALL POSTS (publicado = true for students, all for admins)
  async getPosts(isAdmin = false) {
    try {
      let query = supabase.from('blog_posts').select('*').order('fecha_publicacion', { ascending: false });
      
      if (!isAdmin) {
        query = query.eq('publicado', true);
      }

      const { data, error } = await query;
      if (error) throw error;
      
      return data || [];
    } catch (err) {
      console.error('Error fetching blog posts from Supabase:', err);
      return [];
    }
  },

  // GET SINGLE POST BY SLUG
  async getPostBySlug(slug) {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .single();
      
      if (error) throw error;
      return data;
    } catch (err) {
      console.error('Error fetching post ' + slug + ':', err);
      return null;
    }
  },

  // SAVE POST (Insert or Update)
  async savePost(post) {
    const { id, ...postData } = post;

    try {
      // Si el id no es un UUID valido de Supabase (ej. demo-post-1), tratamos de insertarlo como nuevo
      // Un UUID tiene 36 caracteres.
      if (id && id.length === 36) {
        // Update
        const { data, error } = await supabase
          .from('blog_posts')
          .update(postData)
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        // Insert
        const { data, error } = await supabase
          .from('blog_posts')
          .insert([postData])
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    } catch (err) {
      console.error('Error saving blog post:', err);
      throw err;
    }
  },

  // DELETE POST
  async deletePost(id) {
    try {
      const { error } = await supabase
        .from('blog_posts')
        .delete()
        .eq('id', id);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Error deleting blog post:', err);
      throw err;
    }
  }
};
