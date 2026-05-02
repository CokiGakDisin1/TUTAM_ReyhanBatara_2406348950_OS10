import { useState } from 'react';
import { Globe, ChevronDown } from 'lucide-react';

export default function Discover() {
  const [showMeetupLinks, setShowMeetupLinks] = useState(false);

  return (
    <section id="discover" className="container mx-auto px-6 py-20">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Text Content */}
        <div className="lg:w-1/2 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-5xl font-black">Our Philosophy</h2>
            
            {/* Mock Google Translate */}
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-medium cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <Globe size={16} />
              <span>Translate</span>
              <ChevronDown size={14} />
            </div>
          </div>

          <div className="prose prose-lg dark:prose-invert">
            <p className="text-xl leading-relaxed text-gray-600 dark:text-gray-300">
              We judge modifications not by their looks, but from the background and parts they use. We do not differentiate between differences, but we unite those differences into one because everyone has the same motto and the same goal, so here we will unite them.
            </p>
          </div>

          <div className="relative inline-block">
            <button 
              onClick={() => setShowMeetupLinks(!showMeetupLinks)}
              className="group flex items-center gap-3 text-2xl font-bold text-kalceria-purple hover:text-kalceria-pink transition-colors"
            >
              See Our Meet Up
              <span className="inline-block transition-transform group-hover:translate-x-2">→</span>
            </button>
            
            {showMeetupLinks && (
              <div className="absolute top-full mt-4 left-0 w-72 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700 z-20 animate-in fade-in slide-in-from-top-4">
                <a 
                  href="https://www.instagram.com/p/DLR1M8Byt0x/?igsh=MWhsb2xheDhhdGFicw==" 
                  target="_blank" 
                  rel="noreferrer"
                  className="block px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700"
                >
                  <span className="block font-bold">Glimpse of our events</span>
                  <span className="text-sm text-gray-500">View on Instagram</span>
                </a>
                <a 
                  href="https://www.instagram.com/p/DMwV50pyaj7/?igsh=MWk3MTRlYnc2MXVwdQ==" 
                  target="_blank" 
                  rel="noreferrer"
                  className="block px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <span className="block font-bold">SOCIALCULT EVENT</span>
                  <span className="text-sm text-gray-500">View on Instagram</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Masonry / Collage Placeholder */}
        <div className="lg:w-1/2 w-full grid grid-cols-2 gap-4 h-[600px]">
          <div className="col-span-1 row-span-2 rounded-3xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1511407397940-d57f68e81203?auto=format&fit=crop&q=80&w=600" 
              alt="Community 1" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
            />
          </div>
          <div className="col-span-1 rounded-3xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=600" 
              alt="Community 2" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
            />
          </div>
          <div className="col-span-1 rounded-3xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=600" 
              alt="Community 3" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
            />
          </div>
        </div>

      </div>
    </section>
  );
}
