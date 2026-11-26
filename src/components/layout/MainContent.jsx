import React from 'react';

export const MainContent = ({ children }) => {
  return (
    <main className="flex-1 overflow-y-auto bg-white text-[#111111] px-4 sm:px-6 pb-12 pt-0 transition-all duration-200">
      <div className="w-full">
        {children}
      </div>
    </main>
  );
};

export default MainContent;
