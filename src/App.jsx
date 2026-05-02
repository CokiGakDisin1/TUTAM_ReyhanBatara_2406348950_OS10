import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Discover from './components/Discover';
import OurBuilds from './components/OurBuilds';
import NewsCarousel from './components/NewsCarousel';
import Merchandise from './components/Merchandise';
import Footer from './components/Footer';
import NewsPage from './pages/NewsPage';

// Home Page Component
function Home() {
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState('');
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await axios.get(`${API_URL}/notes`);
      setNotes(response.data);
    } catch (err) {
      console.error("Failed to fetch notes", err);
    }
  };

  const addNote = async (e) => {
    e.preventDefault();
    if (!content) return;
    try {
      await axios.post(`${API_URL}/notes`, { content });
      setContent('');
      fetchNotes();
    } catch (err) {
      console.error("Failed to add note", err);
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`${API_URL}/notes/${id}`);
      fetchNotes();
    } catch (err) {
      console.error("Failed to delete note", err);
    }
  };

  return (
    <div className="space-y-32 pb-20">
      <Hero />
      <Discover />
      <OurBuilds />
      <NewsCarousel />
      <Merchandise />

      {/* Community Board (CRUD Integration) */}
      <section className="container mx-auto px-6 max-w-4xl">
        <div className="bg-gray-50 dark:bg-[#1a1c23] rounded-[3rem] p-12 shadow-inner">
          <h2 className="text-4xl font-black mb-8 text-center">Community Board</h2>
          
          <form onSubmit={addNote} className="flex gap-4 mb-12">
            <input
              type="text"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Leave a comment for Kalceria..."
              className="flex-grow p-5 rounded-2xl bg-white dark:bg-gray-800 border-2 border-transparent focus:border-kalceria-purple outline-none transition-all text-lg shadow-sm"
            />
            <button 
              type="submit"
              className="px-10 py-5 bg-kalceria-purple text-white font-black rounded-2xl hover:bg-kalceria-pink transition-all shadow-lg active:scale-95"
            >
              Post
            </button>
          </form>

          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-gray-200">
            {notes.length > 0 ? notes.map((note) => (
              <div 
                key={note._id || note.id} 
                className="group flex justify-between items-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 dark:border-gray-700 animate-in fade-in slide-in-from-bottom-2"
              >
                <p className="text-lg font-medium text-gray-700 dark:text-gray-200">{note.content}</p>
                <button 
                  onClick={() => deleteNote(note._id || note.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                  title="Delete comment"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                </button>
              </div>
            )) : (
              <p className="text-center text-gray-400 py-10 font-medium">No comments yet. Be the first!</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-[#0f1115] text-gray-900 dark:text-white transition-colors duration-300 flex flex-col font-sans">
        <Navbar />
        
        <main className="flex-grow pt-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news" element={<NewsPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
