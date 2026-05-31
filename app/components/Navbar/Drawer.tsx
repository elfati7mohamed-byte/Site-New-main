"use client";
import React, { ReactNode } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

interface DrawerProps {
  children: ReactNode;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Drawer = ({ children, isOpen, setIsOpen }: DrawerProps) => {
  return (
    <main
      className={
        "fixed inset-0 z-[9999] transition-all duration-500 ease-in-out " +
        (isOpen 
          ? "opacity-100 pointer-events-auto visible" 
          : "opacity-0 pointer-events-none invisible")
      }
    >
      {/* Overlay - خلفية معتمة تظهر خلف القائمة عند فتحها */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500"
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Drawer Section - القائمة الجانبية السوداء */}
      <section
        className={
          "absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-black shadow-2xl transform transition-transform duration-500 ease-in-out " +
          (isOpen ? "translate-x-0" : "-translate-x-full")
        }
      >
        <article className="flex flex-col h-full text-white">
          
          {/* Header - الجزء العلوي داخل القائمة */}
          <header className="flex items-center justify-between p-6 border-b border-gray-800">
            <div className="flex items-center">
               <h2 className="text-2xl font-black bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  BudhokEdu
               </h2>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full hover:bg-gray-800 transition-colors"
            >
              <XMarkIcon className="h-8 w-8 text-white" />
            </button>
          </header>

          {/* Navigation Content - الروابط التي تأتي من DrawerData */}
          <div className="flex-1 overflow-y-auto bg-black py-4">
            <div onClick={() => setIsOpen(false)}>
                {children}
            </div>
          </div>

          {/* Footer - زر الإغلاق السفلي */}
          <footer className="p-6 border-t border-gray-800 bg-black">
            <button
              onClick={() => setIsOpen(false)}
              className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
            >
              Close Menu
            </button>
          </footer>
        </article>
      </section>
    </main>
  );
};

export default Drawer;