import React from 'react';

export const MainContent = ({ children }) => {
  return (
    <main className="flex-1 overflow-y-auto bg-white text-slate-900 p-6 sm:p-8 md:p-10 transition-colors duration-300">
      <div className="max-w-4xl mx-auto w-full">
        {children}
      </div>
    </main>
  );
};

export default MainContent;
