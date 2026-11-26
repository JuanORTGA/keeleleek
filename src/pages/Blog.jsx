import React from 'react';
import BlogGrid from '../components/blog/BlogGrid';
import { motion } from 'framer-motion';

export const Blog = () => {
  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans antialiased flex flex-col selection:bg-[#0072CE] selection:text-white">
      <main className="flex-1 w-full mx-auto py-2">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <BlogGrid />
        </motion.div>
      </main>
    </div>
  );
};

export default Blog;
