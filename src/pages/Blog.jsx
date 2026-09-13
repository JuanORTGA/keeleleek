import React from 'react';
import { useBlog } from '../hooks/useBlog';
import BlogNavbar from '../components/blog/BlogNavbar';
import BlogGrid from '../components/blog/BlogGrid';
import { motion } from 'framer-motion';

export const Blog = () => {
  const { blogLang, changeLanguage } = useBlog();

  return (
    <div className="min-h-screen bg-[#F4F9FA] text-[#111111] font-sans antialiased flex flex-col selection:bg-[#0072CE] selection:text-white">
      <BlogNavbar blogLang={blogLang} changeLanguage={changeLanguage} />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <BlogGrid />
        </motion.div>
      </main>
      
      {/* Work in Estonia Style Public Footer */}
      <footer className="bg-[#E3F5F7] border-t border-[#CCE7EB] py-8 mt-auto text-slate-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#002244] text-white flex items-center justify-center font-black text-[10px]">
              EIS
            </div>
            <span className="font-bold text-[#002244]">
              Keeleleek Cultural Magazine • Work in Estonia Style
            </span>
          </div>
          <span className="text-slate-500 font-medium">
            © 2026 Keeleleek.Todos los derechos reservados
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Blog;
