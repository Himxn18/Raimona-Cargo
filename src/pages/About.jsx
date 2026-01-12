import React from 'react';

const About = () => {
  return (
    <div className="bg-[#0f172a] min-h-screen font-sans text-slate-300 relative overflow-hidden">
      
      {/* --- INJECTED ANIMATION STYLES --- */}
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
        .animate-fade-in-up { animation: fadeInUp 1s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; will-change: opacity, transform, filter; }
        .animate-float-1 { animation: floatSlow 8s ease-in-out infinite; }
        .animate-float-2 { animation: floatMedium 10s ease-in-out infinite; }
        
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>

      {/* --- GLOBAL BACKGROUND MESH --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-800/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 animate-float-1"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/30 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 animate-float-2"></div>
          <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/4"></div>
      </div>

      {/* 1. HERO SECTION */}
      <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 container mx-auto px-6 z-10 text-center animate-fade-in-up">
        <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-200 text-xs font-bold tracking-widest uppercase mb-4 backdrop-blur-sm shadow-[0_0_15px_rgba(59,130,246,0.2)]">
          Our Identity
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-tight text-white">
          About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-300">Raimona Cargo</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-semibold">
          Your trusted logistics partner delivering excellence across the Northeast since 2022.
          Bridging distances with reliability and innovation.
        </p>
      </div>

      <div className="container mx-auto px-6 pb-24 relative z-20">
        
        {/* 2. MAIN STORY CARD (Dark Glassmorphism) */}
        <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-fade-in-up delay-100 border border-white/10">
          <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/5">
            
            {/* Left: Our Story */}
            <div className="p-10 md:p-16">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-2xl shadow-inner border border-blue-500/30">📖</div>
                <h3 className="text-2xl font-bold text-white">Our Story</h3>
              </div>
              <div className="space-y-6 text-slate-400 leading-relaxed font-semibold">
                <p>
                  Established in <span className="font-bold text-blue-300">2022</span>, Raimona Cargo Service began with a singular vision: to redefine logistics in the Northeast. We saw a gap in reliable, efficient transportation and set out to fill it.
                </p>
                <p>
                  Today, we are proud to be a leading logistics provider, helping businesses expand their reach to every corner of the nation. By combining deep industry knowledge with cutting-edge processes, we navigate complex supply chains to drive growth for our partners.
                </p>
              </div>
            </div>

            {/* Right: Our Mission */}
            <div className="p-10 md:p-16 bg-black/20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-2xl shadow-inner border border-amber-500/30">🎯</div>
                <h3 className="text-2xl font-bold text-white">Our Mission</h3>
              </div>
              <p className="text-slate-400 leading-relaxed mb-8 font-semibold">
                As a specialized arm of the <span className="font-bold text-slate-200">RAIMONA GROUP</span>,  our mission is to offer flexible, cost-effective, and technology-enabled logistics solutions tailored to the unique needs of our diverse clientele.""
              </p>
              
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Industries We Empower</h4>
                <div className="flex flex-wrap gap-2">
                  {['Pharmaceuticals', 'Healthcare', 'Chemicals', 'Automotive', 'Electronics', 'Retail'].map((item, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-slate-300 shadow-sm hover:bg-white/10 hover:border-blue-400/50 hover:text-white hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all cursor-default backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 3. CORE VALUES SECTION */}
        <div className="mt-24 animate-fade-in-up delay-200">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-white mb-4">Our Core Values</h3>
            <p className="text-slate-400 max-w-xl mx-auto font-semibold">The principles that guide every shipment, every decision, and every interaction.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Value 1: Reliability */}
            <div className="group bg-white/5 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/5 hover:border-blue-500/30 hover:bg-white/10 hover:-translate-y-2 relative overflow-hidden backdrop-blur-sm">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>
              <div className="w-14 h-14 bg-blue-900/30 border border-blue-500/20 rounded-2xl flex items-center justify-center mb-6 text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-lg">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">Reliability</h4>
              <p className="text-slate-400 leading-relaxed text-sm font-semibold group-hover:text-slate-300">
                We deliver on our promises, every time. Your cargo is our responsibility, and we take that seriously with punctual and safe handling.
              </p>
            </div>

            {/* Value 2: Innovation */}
            <div className="group bg-white/5 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/5 hover:border-amber-500/30 hover:bg-white/10 hover:-translate-y-2 relative overflow-hidden backdrop-blur-sm">
              <div className="absolute top-0 left-0 w-1 h-full bg-amber-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>
              <div className="w-14 h-14 bg-amber-900/30 border border-amber-500/20 rounded-2xl flex items-center justify-center mb-6 text-amber-400 group-hover:bg-amber-500 group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-lg">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h4 className="text-xl font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">Innovation</h4>
              <p className="text-slate-400 leading-relaxed text-sm font-semibold group-hover:text-slate-300">
                Constantly evolving our technology and processes to navigate the challenging logistics landscape and provide smarter solutions.
              </p>
            </div>

            {/* Value 3: Integrity */}
            <div className="group bg-white/5 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/5 hover:border-emerald-500/30 hover:bg-white/10 hover:-translate-y-2 relative overflow-hidden backdrop-blur-sm">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>
              <div className="w-14 h-14 bg-emerald-900/30 border border-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-lg">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              </div>
              <h4 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">Integrity</h4>
              <p className="text-slate-400 leading-relaxed text-sm font-semibold  group-hover:text-slate-300">
                Honesty and transparency are our foundation. We build lasting relationships with our clients based on trust, clarity, and ethical practices.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default About;