import { useState, useEffect } from 'react';
import { blogService } from '../services/blogService';
import { useProgressStore } from '../stores/useProgressStore';
import { storageService } from '../services/storageService';

const BLOG_LANG_EVENT = 'keeleleek_blog_lang_changed';

export const useBlog = (slug = null) => {
  const { profile } = useProgressStore();
  const [posts, setPosts] = useState([]);
  const [post, setPost] = useState(null);
  const [postsLoading, setPostsLoading] = useState(true);
  const [postLoading, setPostLoading] = useState(false);
  const [error, setError] = useState(null);

  const [blogLang, setBlogLang] = useState(() => {
    return localStorage.getItem('keeleleek_blog_lang') || profile?.idioma_blog || 'es';
  });

  // Listen to language changes globally
  useEffect(() => {
    const handleLangChange = (e) => {
      if (e.detail && e.detail !== blogLang) {
        setBlogLang(e.detail);
      }
    };
    window.addEventListener(BLOG_LANG_EVENT, handleLangChange);
    return () => window.removeEventListener(BLOG_LANG_EVENT, handleLangChange);
  }, [blogLang]);

  const changeLanguage = (lang) => {
    setBlogLang(lang);
    localStorage.setItem('keeleleek_blog_lang', lang);
    window.dispatchEvent(new CustomEvent(BLOG_LANG_EVENT, { detail: lang }));
    
    const userId = profile?.id;
    if (userId) {
      storageService.saveSettings(userId, { idioma_blog: lang });
    }
  };

  useEffect(() => {
    const loadPosts = async () => {
      setPostsLoading(true);
      setError(null);
      try {
        const data = await blogService.getPosts(false);
        setPosts(data || []);
      } catch (err) {
        setError(err);
      } finally {
        setPostsLoading(false);
      }
    };

    const loadSinglePost = async () => {
      setPostLoading(true);
      setError(null);
      try {
        const data = await blogService.getPostBySlug(slug);
        if (data) {
          setPost(data);
        } else {
          setError(new Error('Artículo no encontrado'));
        }
      } catch (err) {
        setError(err);
      } finally {
        setPostLoading(false);
      }
    };
    
    if (!slug) {
      loadPosts();
    } else {
      loadSinglePost();
    }
  }, [slug]);

  const getPostBySlug = async (postSlug) => {
    try {
      return await blogService.getPostBySlug(postSlug);
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  return {
    posts,
    post,
    postsLoading,
    postLoading,
    error,
    blogLang,
    changeLanguage,
    getPostBySlug
  };
};
