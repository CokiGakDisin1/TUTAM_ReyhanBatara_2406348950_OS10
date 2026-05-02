import { useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import CheckoutSimulator from './CheckoutSimulator';

export default function Merchandise() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAuthWarning, setShowAuthWarning] = useState(false);

  // Mock global auth state for this demo (assuming user is NOT logged in initially)
  // Ambil status login dari localStorage
  const isUserLoggedIn = localStorage.getItem('token') || localStorage.getItem('user');

  const products = [
    {
      id: 1,
      name: "VW Beetle Rio Edition",
      type: "T-Shirt",
      price: "Rp 150.000",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=400",
      hasColors: true,
      hasSizes: true,
    },
    {
      id: 2,
      name: "Nissan GTR R35 Japan",
      type: "T-Shirt",
      price: "Rp 150.000",
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=400",
      hasColors: true,
      hasSizes: true,
    },
    {
      id: 3,
      name: "E30 ACS German",
      type: "T-Shirt",
      price: "Rp 150.000",
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=400",
      hasColors: true,
      hasSizes: true,
    },
    {
      id: 4,
      name: "Kalceria Official Hat",
      type: "Hat",
      price: "Rp 120.000",
      image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=400",
      hasColors: false,
      hasSizes: false,
    },
    {
      id: 5,
      name: "Kalceria Cricket Lighter",
      type: "Accessories",
      price: "Rp 25.000",
      image: "https://images.unsplash.com/photo-1606788892183-5098ce11964f?auto=format&fit=crop&q=80&w=400",
      hasColors: true,
      hasSizes: false,
    }
  ];

  const handleAddToCart = () => {
    // Enable checkout directly for demo/guest purposes
    setShowCheckout(true);
    setSelectedProduct(null);
  };

  return (
    <section className="container mx-auto px-6 pt-12">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-black mb-4">Official Merchandise</h2>
        <p className="text-xl text-gray-600 dark:text-gray-400">Wear the culture.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
        {products.map(product => (
          <div 
            key={product.id} 
            onClick={() => setSelectedProduct(product)}
            className="group cursor-pointer bg-white dark:bg-gray-800 rounded-3xl p-4 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-gray-100">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform" />
            </div>
            <div>
              <p className="text-sm font-bold text-kalceria-purple mb-1">{product.type}</p>
              <h3 className="text-lg font-bold mb-2 line-clamp-1">{product.name}</h3>
              <p className="text-xl font-medium">{product.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-4xl w-full flex flex-col md:flex-row overflow-hidden relative">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 bg-white/50 backdrop-blur rounded-full hover:bg-white text-black z-10 transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="md:w-1/2 bg-gray-100 dark:bg-gray-800">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <p className="text-kalceria-purple font-bold mb-2">{selectedProduct.type}</p>
              <h2 className="text-4xl font-black mb-4">{selectedProduct.name}</h2>
              <p className="text-3xl font-medium mb-8">{selectedProduct.price}</p>

              {selectedProduct.hasSizes && (
                <div className="mb-6">
                  <p className="font-bold mb-3">Select Size</p>
                  <div className="flex gap-3">
                    {['S', 'M', 'L', 'XL'].map(size => (
                      <button key={size} className="w-12 h-12 rounded-xl border-2 border-gray-200 dark:border-gray-700 font-bold hover:border-kalceria-purple hover:text-kalceria-purple transition-colors focus:border-kalceria-purple focus:bg-kalceria-purple/10">
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedProduct.hasColors && (
                <div className="mb-8">
                  <p className="font-bold mb-3">Select Color</p>
                  <div className="flex gap-3">
                    {['bg-white border-2 border-gray-200', 'bg-black', 'bg-red-500', 'bg-blue-500', 'bg-gray-400'].map((color, i) => (
                      <button key={i} className={`w-10 h-10 rounded-full shadow-inner ${color} ring-2 ring-transparent hover:ring-kalceria-purple focus:ring-kalceria-purple transition-all outline-none`}></button>
                    ))}
                  </div>
                </div>
              )}

              <button 
                onClick={handleAddToCart}
                className="w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black text-lg rounded-xl hover:bg-kalceria-purple dark:hover:bg-kalceria-purple dark:hover:text-white transition-colors flex justify-center items-center gap-3"
              >
                <ShoppingBag size={24} />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Auth Warning Toast */}
      {showAuthWarning && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-5">
          <div className="bg-red-500 text-white px-8 py-4 rounded-full shadow-2xl font-bold flex items-center gap-3">
            Already have account??? Please Sign in or Register to explore more about Kalceria
            <button onClick={() => setShowAuthWarning(false)}><X size={20} className="opacity-70 hover:opacity-100" /></button>
          </div>
        </div>
      )}

      {/* Checkout Simulator */}
      <CheckoutSimulator isOpen={showCheckout} onClose={() => setShowCheckout(false)} />
    </section>
  );
}
