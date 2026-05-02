import { Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0f1115] border-t border-gray-200 dark:border-gray-800 pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12">
          
          <div className="flex flex-col items-center md:items-start">
            <img src="/kalceria-logo.png" alt="Kalceria" className="h-12 w-auto mb-4" />
            <p className="text-gray-500 max-w-sm text-center md:text-left">
              Culture is Art. The new way of car community bringing their spirit and pride toward modification.
            </p>
          </div>

          <div className="flex gap-6">
            <a 
              href="https://www.instagram.com/kalceria_?igsh=aTRkdW5xemF2dGtl&utm_source=qr" 
              target="_blank" 
              rel="noreferrer"
              className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-kalceria-pink hover:text-white transition-all text-gray-600 dark:text-gray-400"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            
            <a 
              href="https://www.tiktok.com/@kalcer.ceria?_r=1&_t=ZS-95o08lG16vN" 
              target="_blank" 
              rel="noreferrer"
              className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-kalceria-purple hover:text-white transition-all text-gray-600 dark:text-gray-400"
            >
              {/* Custom TikTok Icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.589 6.686a4.793 4.793 0 0 1-3.97-1.58A4.811 4.811 0 0 1 14.542 1h-3.66v15.174a3.13 3.13 0 1 1-3.132-3.128c.176 0 .35.015.52.043v-3.8A6.88 6.88 0 0 0 7.75 9.176a6.892 6.892 0 1 0 6.891 6.892V7.472a8.552 8.552 0 0 0 5.485 2.006v-3.792a4.78 4.78 0 0 1-.537 1z"/>
              </svg>
            </a>
            
            <a 
              href="https://trakteer.id/kalceria" 
              target="_blank" 
              rel="noreferrer"
              className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-kalceria-yellow hover:text-white transition-all text-gray-600 dark:text-gray-400"
            >
              {/* Custom Trakteer Icon placeholder using a Coffee cup representation */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
                <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
                <line x1="6" y1="1" x2="6" y2="4"></line>
                <line x1="10" y1="1" x2="10" y2="4"></line>
                <line x1="14" y1="1" x2="14" y2="4"></line>
              </svg>
            </a>
          </div>
        </div>
        
        <div className="text-center pt-8 border-t border-gray-100 dark:border-gray-800 text-sm text-gray-500">
          © {new Date().getFullYear()} Kalceria Media. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
