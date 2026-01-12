import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import ClientsSection from '../components/ClientsSection'

const Home = () => {
  const features = [
    {
      icon: '⚡',
      title: 'Fast Delivery',
      description: 'Express shipping options available for time-sensitive shipments'
    },
    {
      icon: '📞',
      title: '24/7 Support',
      description: 'Our logistics experts are always available to help with your shipping needs.'
    },
    {
      icon: '🔒',
      title: 'Secure Transport',
      description: 'Your cargo is insured and handled with maximum security'
    },
    {
      icon: '🛜',
      title: 'Wide Coverage',
      description: 'Comprehensive coverage across Assam and Mizoram for all your transport needs.'
    },
    {
      icon: '🏭',
      title: 'Trusted by Industry',
      description: 'Preferred logistics partner for major veterinary and agricultural companies'
    },
    {
      icon: '🌡️',
      title: 'Climate Controlled',
      description: 'Specialized vehicles to keep sensitive medicines and vaccines at the perfect temperature.'
    }
  ]

  return (
    <div className="font-sans text-slate-300 bg-[#0f172a] overflow-hidden selection:bg-blue-500/30 selection:text-blue-200">
      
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
        
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>

      {/* --- GLOBAL BACKGROUND MESH --- */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-800/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 animate-float-1"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/30 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 animate-float-2"></div>
          <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/4"></div>
      </div>

      {/* ================= HERO SECTION ================= */}
      <section className="relative z-10 pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="container mx-auto px-6 animate-enter">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8 ">
            
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-200 text-xs font-bold tracking-widest uppercase backdrop-blur-md shadow-[0_0_15px_rgba(59,130,246,0.2)] mt-20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
              </span>
              Expert Logistics Since 2022
            </div>

            {/* Headline */}
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight tracking-tight text-white drop-shadow-2xl">
              Logistics that <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300/80">
                Moves Business
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-lg text-slate-400 leading-relaxed max-w-xl mx-auto font-semibold">
              Secure, fast, and reliable transportation across the Northeast. 
              We handle the complexities of logistics so you can focus on growth.
            </p>

            {/* Action Buttons */}
         <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">

  <Link to="/booking">

    <Button

      size="lg"

      className="w-full sm:w-auto bg-gradient-to-r from-purple-500/10 to-indigo-500/10 hover:from-purple-500/20 hover:to-indigo-500/20 border border-purple-500/20 text-purple-50 hover:text-white backdrop-blur-md shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transition-all duration-300"

    >

      Book Shipment

    </Button>

  </Link>

  <Link to="/admin">

    <Button

      size="lg"

      variant="outline"

      className="w-full sm:w-auto bg-gradient-to-r from-cyan-900/20 to-slate-900/40 hover:from-cyan-800/30 hover:to-slate-800/50 border border-cyan-500/20 text-cyan-100 hover:text-white backdrop-blur-md shadow-[0_0_10px_rgba(6,182,212,0.4)] hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all duration-300"

    >

      Admin Portal

    </Button>

  </Link>

</div>

            {/* Credentials / Legal Info */}
            <div className="mt-8 inline-flex flex-col sm:flex-row gap-6 p-5 rounded-2xl bg-white/5 border border-white/10 shadow-xl backdrop-blur-md items-center">
              <div className="flex flex-col">
                <span className="text-[10px] text-blue-300 font-bold tracking-widest uppercase mb-1 opacity-80">GSTIN No</span>
                <span className="text-sm text-white font-mono tracking-wide font-semibold">18ABGFR8867H1ZH</span>
              </div>
              <div className="hidden sm:block w-px h-8 bg-white/10"></div>
              <div className="flex flex-col">
                <span className="text-[10px] text-blue-300 font-bold tracking-widest uppercase mb-1 opacity-80">MSME Reg No</span>
                <span className="text-sm text-white font-mono tracking-wide font-semibold">UDYAM-AS-O3-0047597</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="relative z-10 py-24 animate-enter delay-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight mt-10">Why Choose Us</h2>
            <p className="text-slate-400 font-semibold max-w-2xl mx-auto">Engineered for reliability, optimized for speed.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2
                  bg-white/5 border border-white/5 backdrop-blur-sm
                  hover:bg-white/10 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]"
              >
                <div className="text-4xl mb-6 bg-slate-800/50 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/5 shadow-inner group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white tracking-tight group-hover:text-blue-200 transition-colors">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-semibold group-hover:text-slate-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section className="relative z-10 py-20 border-y border-white/5 bg-black/20 backdrop-blur-sm animate-enter delay-200">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
            <div className="px-4">
              <div className="text-4xl lg:text-5xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">3+</div>
              <div className="text-xs font-bold text-blue-400 uppercase tracking-widest">Years Experience</div>
            </div>
            <div className="px-4">
              <div className="text-4xl lg:text-5xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">25+</div>
              <div className="text-xs font-bold text-blue-400 uppercase tracking-widest">Districts Covered</div>
            </div>
            <div className="px-4">
              <div className="text-4xl lg:text-5xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">5K+</div>
              <div className="text-xs font-bold text-blue-400 uppercase tracking-widest">Happy Clients</div>
            </div>
            <div className="px-4 border-r-0">
              <div className="text-4xl lg:text-5xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">6K+</div>
              <div className="text-xs font-bold text-blue-400 uppercase tracking-widest">Deliveries/Month</div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CLIENTS SECTION ================= */}
      <div className="relative z-10 py-20 animate-enter delay-300">
        <ClientsSection />
      </div>

      {/* ================= CTA SECTION ================= */}
      <section className="relative z-10 py-24 animate-enter delay-300">
        <div className="container mx-auto px-6">
          <div className="relative rounded-[2.5rem] p-12 md:p-20 text-center overflow-hidden border border-white/10 shadow-2xl">
            
            {/* CTA Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-slate-900/90 to-slate-950/95 backdrop-blur-xl"></div>
            
            {/* CTA Decorative Blobs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-50%] left-[-20%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-50%] right-[-20%] w-[500px] h-[500px] bg-purple-800/20 rounded-full blur-[100px]"></div>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">Ready to Ship with Confidence?</h2>
              <p className="text-lg md:text-xl text-slate-300 mb-10 font-semibold leading-relaxed">
                Join thousands of businesses across the Northeast that trust Raimona Cargo for their logistics needs.
              </p>
              
           <Link to="/booking">

    <Button

      size="lg"

      className="w-full sm:w-auto bg-gradient-to-r from-purple-500/10 to-indigo-500/10 hover:from-purple-500/20 hover:to-indigo-500/20 border border-purple-500/20 text-purple-50 hover:text-white backdrop-blur-md shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transition-all duration-300"

    >

      Book Shipment

    </Button>

  </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home