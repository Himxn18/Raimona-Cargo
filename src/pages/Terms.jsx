import React from 'react'
import Navbar from '../layouts/Navbar'
import Footer from '../layouts/Footer'

const Terms = () => {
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
          <span className="text-purple-400 font-bold tracking-widest uppercase text-xs">Legal</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">Terms of Service</h1>
          <p className="text-slate-400">Last Updated: January 12, 2026</p>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto space-y-12">
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
            <p className="leading-relaxed text-slate-400">
              By accessing and using the Raimona Cargo website and services, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Prohibited Items</h2>
            <p className="leading-relaxed text-slate-400 mb-4">
              For safety and legal compliance, the following items are strictly prohibited for shipment through Raimona Cargo:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg text-red-200 text-sm">
                <span className="font-bold block mb-1">⚠️ Hazardous Materials</span>
                Explosives, flammable liquids, radioactive materials, or toxic waste.
              </div>
              <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg text-red-200 text-sm">
                <span className="font-bold block mb-1">🚫 Illegal Contraband</span>
                Illicit drugs, weapons, or any items prohibited by Indian law.
              </div>
              <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg text-red-200 text-sm">
                <span className="font-bold block mb-1">💎 High Value Uninsured</span>
                Cash, bullion, or extremely high-value jewelry without prior declaration.
              </div>
              <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg text-red-200 text-sm">
                <span className="font-bold block mb-1">🐾 Live Animals</span>
                Livestock or pets (unless using our specialized livestock service).
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Liability & Delays</h2>
            <p className="leading-relaxed text-slate-400">
              Raimona Cargo will make every reasonable effort to deliver shipments according to our regular delivery schedules. However, these schedules are not guaranteed and do not form part of the contract. We are not liable for any loss or damage arising from circumstances beyond our control ("Force Majeure"), including but not limited to: natural disasters, traffic accidents, government actions, or labor strikes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Cancellations & Refunds</h2>
            <ul className="list-disc pl-5 space-y-2 text-slate-400">
              <li>Bookings can be cancelled within <strong>1 hour</strong> of placement for a full refund.</li>
              <li>Once the shipment has been picked up by our driver, cancellations are no longer possible.</li>
              <li>Refunds will be processed to the original payment method within 5-7 business days.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Governing Law</h2>
            <p className="leading-relaxed text-slate-400">
              These terms shall be governed by the laws of India. Any disputes arising from the use of this service are subject to the exclusive jurisdiction of the courts in <strong>Guwahati, Assam</strong>.
            </p>
          </section>

        </div>
      </div>

    </div>
  )
}

export default Terms