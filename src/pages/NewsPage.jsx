import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NewsPage() {
  // Mock 20 news articles
  const news = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    title: `Automotive Tech Update ${i + 1}: The Future of Electric Vehicles`,
    excerpt: `Discover the latest innovations in battery technology and self-driving features that are revolutionizing the car industry...`,
    image: `https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600`,
    date: `2026-05-${(i % 30) + 1}`.padStart(10, '0')
  }));

  return (
    <div className="container mx-auto px-6 py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-kalceria-purple hover:text-kalceria-pink transition-colors mb-8">
        <ArrowLeft size={20} />
        Back to Home
      </Link>
      <h1 className="text-4xl font-bold mb-12">Latest Automotive News</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {news.map((item) => (
          <article key={item.id} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group cursor-pointer">
            <div className="relative h-48 overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <span className="text-sm text-gray-500 dark:text-gray-400">{item.date}</span>
              <h2 className="text-xl font-bold mt-2 mb-3 line-clamp-2">{item.title}</h2>
              <p className="text-gray-600 dark:text-gray-300 line-clamp-3">{item.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
