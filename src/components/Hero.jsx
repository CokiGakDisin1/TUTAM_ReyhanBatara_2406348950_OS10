export default function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 bg-white dark:bg-[#0f1115]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-kalceria-yellow opacity-20 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-kalceria-pink opacity-20 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-pulse delay-700" />
        <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[500px] bg-kalceria-purple opacity-20 blur-[150px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-pulse delay-1000" />
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center">
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-kalceria-yellow via-kalceria-pink to-kalceria-purple">
            Culture Is Art
          </span>
        </h1>
        
        <p className="max-w-3xl mx-auto text-xl md:text-2xl leading-relaxed text-gray-600 dark:text-gray-300 mb-12 font-medium">
          When every people meet in one place with the same passion, the world would keep us intouch everytime. 
          Culture is the new way of car community brings their spirit and pride toward their modification. 
          We believe in <span className="font-bold text-kalceria-purple">#DifferentRidesSameObssesion</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={() => scrollToSection('discover')}
            className="w-full sm:w-auto px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-kalceria-purple to-kalceria-pink rounded-full hover:scale-105 transition-transform shadow-xl shadow-kalceria-purple/20"
          >
            Discover Kalceria
          </button>
          <button 
            onClick={() => scrollToSection('builds')}
            className="w-full sm:w-auto px-10 py-4 text-lg font-bold text-gray-900 dark:text-white bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-full hover:border-kalceria-purple transition-colors shadow-xl shadow-black/5"
          >
            Our Builds
          </button>
        </div>
      </div>
    </section>
  );
}
