import React from 'react'
import Navbar from '../layouts/Navbar'
import Footer from '../layouts/Footer'

const Privacy = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-300 font-sans overflow-hidden selection:bg-blue-500/30 selection:text-blue-200">
      
      {/* --- INJECTED CSS (Animations) --- */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px) scale(0.98); filter: blur(10px); }
          to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-20px, 20px); }
        }
        @keyframes floatMedium {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -20px); }
        }
        .animate-enter { animation: fadeInUp 1s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; will-change: opacity, transform, filter; }
        .animate-float-1 { animation: floatSlow 8s ease-in-out infinite; }
        .animate-float-2 { animation: floatMedium 10s ease-in-out infinite; }
      `}</style>

      {/* --- GLOBAL BACKGROUND MESH --- */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-800/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 animate-float-1"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/30 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 animate-float-2"></div>
          <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/4"></div>
      </div>

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10 animate-enter">
        
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-12 border-b border-white/10 pb-8">
          <span className="text-blue-400 font-bold tracking-widest uppercase text-xs">Legal</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">Privacy Policy</h1>
          <p className="text-slate-400">Last Updated: January 12, 2026</p>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto space-y-12">
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Information We Collect</h2>
            <p className="leading-relaxed mb-4">
              When you use Raimona Cargo to book a shipment, we collect the following personal information to facilitate your service:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-400">
              <li><strong>Personal Identity:</strong> Name of the sender and receiver.</li>
              <li><strong>Contact Details:</strong> Email address and phone number for shipment updates.</li>
              <li><strong>Location Data:</strong> Pickup address and delivery destination.</li>
              <li><strong>Shipment Specifics:</strong> Description of goods, weight, and box count.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Your Information</h2>
            <p className="leading-relaxed text-slate-400">
              We use the data we collect exclusively for the following purposes:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-400 mt-4">
              <li>Processing and fulfilling your shipment orders.</li>
              <li>Sending digital invoices and booking confirmations via email.</li>
              <li> contacting you regarding delivery status, delays, or issues.</li>
              <li>Improving our website functionality and customer service.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Data Protection</h2>
            <p className="leading-relaxed text-slate-400">
              We implement industry-standard security measures to maintain the safety of your personal information. We do not sell, trade, or transfer your data to outside parties, except for trusted third parties who assist us in operating our website (such as payment processors or cloud hosting services), so long as those parties agree to keep this information confidential.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Contact Us</h2>
            <p className="leading-relaxed text-slate-400 mb-4">
              If you have any questions regarding this privacy policy, you may contact us at:
            </p>
            <div className="bg-white/5 p-6 rounded-xl border border-white/10">
              <p className="text-white font-bold mb-1">Raimona Cargo HQ</p>
              <p className="text-slate-400 text-sm">A.E.C Road, Jalukbari, Guwahati, Assam-781013</p>
              <p className="text-blue-400 text-sm mt-2">raimonacargo@gmail.com</p>
            </div>
          </section>

        </div>
      </div>

    </div>
  )
}

export default Privacy