import React from 'react';
import { useParams } from 'react-router-dom';
import { useBlog } from '../hooks/useBlog';
import { useLanguageStore } from '../stores/useLanguageStore';
import BlogPost from '../components/blog/BlogPost';
import { motion } from 'framer-motion';

export const BlogPostPage = () => {
  const { slug } = useParams();
  const { post, postLoading, error } = useBlog(slug);
  const { currentLang } = useLanguageStore();

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans antialiased flex flex-col selection:bg-[#0072CE] selection:text-white">
      <main className="flex-1 w-full mx-auto py-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <BlogPost
            post={post}
            postLoading={postLoading}
            error={error}
            blogLang={currentLang || 'es'}
          />
        </motion.div>
      </main>
    </div>
  );
};

export default BlogPostPage;
