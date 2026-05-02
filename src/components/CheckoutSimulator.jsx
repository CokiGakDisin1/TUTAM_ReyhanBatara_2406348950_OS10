import { useState } from 'react';
import { CreditCard, Wallet, QrCode, Building, CheckCircle2, Package, Truck, Home } from 'lucide-react';

export default function CheckoutSimulator({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('debit');
  const [isPaid, setIsPaid] = useState(false);
  const [trackingStep, setTrackingStep] = useState(0);

  const handlePayment = () => {
    setIsPaid(true);
    // Simulate tracking process
    setTimeout(() => setTrackingStep(1), 1000); // Proses
    setTimeout(() => setTrackingStep(2), 2500); // Dikirim
    setTimeout(() => setTrackingStep(3), 4000); // Telah tiba
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {isPaid ? (
          <div className="p-12 text-center">
            <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-3xl font-bold mb-4">Pembayaran terverifikasi!</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-12">Terima kasih telah berbelanja Bersama kami.</p>

            <div className="relative flex justify-between items-center max-w-md mx-auto">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 -z-10 -translate-y-1/2"></div>
              <div className={`absolute top-1/2 left-0 h-1 bg-kalceria-purple -z-10 -translate-y-1/2 transition-all duration-1000`} style={{ width: trackingStep >= 3 ? '100%' : trackingStep === 2 ? '50%' : '0%' }}></div>
              
              <div className="flex flex-col items-center gap-2 bg-white dark:bg-gray-900 px-2">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${trackingStep >= 1 ? 'bg-kalceria-purple text-white' : 'bg-gray-200 text-gray-500'}`}>
                  <Package size={24} />
                </div>
                <span className="text-sm font-bold">Proses</span>
              </div>
              
              <div className="flex flex-col items-center gap-2 bg-white dark:bg-gray-900 px-2">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${trackingStep >= 2 ? 'bg-kalceria-purple text-white' : 'bg-gray-200 text-gray-500'}`}>
                  <Truck size={24} />
                </div>
                <span className="text-sm font-bold">Dikirim</span>
              </div>
              
              <div className="flex flex-col items-center gap-2 bg-white dark:bg-gray-900 px-2">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${trackingStep >= 3 ? 'bg-kalceria-purple text-white' : 'bg-gray-200 text-gray-500'}`}>
                  <Home size={24} />
                </div>
                <span className="text-sm font-bold">Telah tiba</span>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="mt-12 px-8 py-3 bg-gray-100 dark:bg-gray-800 font-bold rounded-full hover:bg-gray-200 transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row h-full">
            {/* Sidebar */}
            <div className="w-full md:w-1/3 bg-gray-50 dark:bg-gray-800 p-6 border-r border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold mb-6">Payment Method</h3>
              <div className="space-y-2">
                {[
                  { id: 'debit', icon: Building, label: 'Debit Card' },
                  { id: 'credit', icon: CreditCard, label: 'Credit Card' },
                  { id: 'va', icon: Building, label: 'Virtual Account' },
                  { id: 'ewallet', icon: Wallet, label: 'e-Wallet' },
                  { id: 'qr', icon: QrCode, label: 'QRIS' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl font-medium transition-all ${
                      activeTab === tab.id 
                        ? 'bg-kalceria-purple text-white shadow-lg' 
                        : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <tab.icon size={20} />
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="w-full md:w-2/3 p-8 flex flex-col">
              <div className="flex-grow">
                {activeTab === 'debit' && (
                  <div className="space-y-6">
                    <h4 className="font-bold text-lg">Select Bank</h4>
                    <select className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                      <option>BCA</option><option>BNI</option><option>BRI</option>
                      <option>Mandiri</option><option>BSI</option><option>CIMB NIAGA</option>
                    </select>
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 rounded-xl">
                      <p className="font-bold mb-2">Instructions:</p>
                      <ul className="list-decimal pl-4 space-y-1 text-sm">
                        <li>Login to your mobile banking</li>
                        <li>Select Transfer {'>'} Other Account</li>
                        <li>Enter account number: <span className="font-mono font-bold text-lg block mt-2">234273684</span></li>
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'credit' && (
                  <div className="space-y-4">
                    <h4 className="font-bold text-lg mb-4">Card Details</h4>
                    <div className="flex gap-4 mb-4">
                      <span className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded font-bold">Visa</span>
                      <span className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded font-bold">MasterCard</span>
                      <span className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded font-bold">AMEX</span>
                    </div>
                    <input type="text" placeholder="Card Number" className="w-full p-4 rounded-xl border border-gray-200 dark:bg-gray-800" />
                    <div className="flex gap-4">
                      <input type="text" placeholder="MM/YY" className="w-1/2 p-4 rounded-xl border border-gray-200 dark:bg-gray-800" />
                      <input type="text" placeholder="CVC" className="w-1/2 p-4 rounded-xl border border-gray-200 dark:bg-gray-800" />
                    </div>
                    <input type="text" placeholder="Cardholder Name" className="w-full p-4 rounded-xl border border-gray-200 dark:bg-gray-800" />
                  </div>
                )}

                {activeTab === 'va' && (
                  <div className="space-y-6">
                    <h4 className="font-bold text-lg">Virtual Account</h4>
                    <select className="w-full p-4 rounded-xl border border-gray-200 dark:bg-gray-800">
                      <option>BCA Virtual Account</option><option>BNI Virtual Account</option>
                      <option>Mandiri Virtual Account</option>
                    </select>
                    <div className="text-center p-8 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-gray-500 mb-2">Your VA Number:</p>
                      <p className="text-3xl font-mono font-bold tracking-widest">{Math.floor(Math.random() * 9000000000) + 1000000000}</p>
                    </div>
                  </div>
                )}

                {activeTab === 'ewallet' && (
                  <div className="space-y-6">
                    <h4 className="font-bold text-lg">Select e-Wallet</h4>
                    <select className="w-full p-4 rounded-xl border border-gray-200 dark:bg-gray-800">
                      <option>Gopay</option><option>OVO</option><option>Dana</option>
                    </select>
                    <div className="text-center p-8 bg-gray-50 dark:bg-gray-800 rounded-xl border-dashed border-2 border-gray-300">
                      <p className="text-gray-500 mb-2">Payment Code:</p>
                      <p className="text-3xl font-mono font-bold tracking-widest text-kalceria-pink">{Math.floor(Math.random() * 900000) + 100000}</p>
                      <p className="text-sm mt-4">Open your app and enter this code to pay.</p>
                    </div>
                  </div>
                )}

                {activeTab === 'qr' && (
                  <div className="space-y-6 text-center">
                    <h4 className="font-bold text-lg">Scan to Pay</h4>
                    <div className="w-48 h-48 mx-auto bg-gray-200 rounded-xl flex items-center justify-center relative overflow-hidden">
                      {/* Fake QR pattern */}
                      <div className="absolute inset-2 bg-[url('https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg')] bg-cover opacity-50"></div>
                      <a 
                        href="https://mobilmo.com/review-mobil/first-impression-dari-toyota-harrier-2018-suv-mewah-asli-jepang-aid2775" 
                        target="_blank" 
                        rel="noreferrer"
                        className="relative z-10 px-4 py-2 bg-white text-black font-bold rounded shadow-lg hover:scale-105 transition-transform"
                      >
                        Simulate Scan
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 flex gap-4">
                <button 
                  onClick={onClose}
                  className="flex-1 py-4 font-bold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handlePayment}
                  className="flex-1 py-4 font-bold text-white bg-kalceria-purple rounded-xl hover:bg-kalceria-pink transition-colors"
                >
                  Saya sudah membayar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
