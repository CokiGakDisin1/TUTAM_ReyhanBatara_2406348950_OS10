import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export default function NewsCarousel() {
  const scrollRef = useRef(null);

  // Mock 11 news items
  const news = Array.from({ length: 11 }, (_, i) => ({
    id: i,
    title: `Automotive Tech Update ${i + 1}`,
    excerpt: `Latest innovations in the car industry focusing on performance and sustainability...`,
    image: `https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=400`
  }));

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-gray-100 dark:bg-[#15171d] py-20 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-5xl font-black mb-4">Latest Automotive News</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">Stay updated with the latest in car industry tech.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button onClick={() => scroll('left')} className="p-3 bg-white dark:bg-gray-800 rounded-full shadow hover:scale-110 transition-transform">
            <ChevronLeft size={24} />
          </button>
          <button onClick={() => scroll('right')} className="p-3 bg-white dark:bg-gray-800 rounded-full shadow hover:scale-110 transition-transform">
            <ChevronRight size={24} />
          </button>
          
          <Link 
            to="/news"
            className="ml-4 px-6 py-3 bg-kalceria-purple text-white font-bold rounded-full hover:bg-kalceria-pink transition-colors"
          >
            Search More
          </Link>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto px-6 pb-8 snap-x snap-mandatory scrollbar-hide container mx-auto"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {news.map((item) => (
          <div key={item.id} className="min-w-[350px] md:min-w-[400px] snap-center bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-xl">
            <div className="h-48 overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{item.excerpt}</p>
              <button className="text-kalceria-pink font-bold hover:text-kalceria-purple transition-colors">
                Read Full Story →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
