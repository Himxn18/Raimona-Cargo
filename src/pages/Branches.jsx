import React from 'react';
import SectionHeading from '../components/SectionHeading';

// Simple Icons
const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const BuildingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

const Branches = () => {
  const branches = [
    {
      type: 'Head Office',
      city: 'Guwahati',
      address: 'A.E.C. Road, Jalukbari, Guwahati, Kamrup Metro, Assam - 781013',
      isHeadOffice: true,
      mapLink: 'https://maps.google.com/?q=A.E.C.+ROAD,+JALUKBARI,+GUWAHATI,+ASSAM'
    },
    {
      type: 'Branch Office',
      city: 'Rangia',
      address: 'Ward No-3, Hospital Road, Murara, PO: Rangia, Kamrup, Assam - 781354',
      isHeadOffice: false,
      mapLink: 'https://maps.google.com/?q=Ward+No-3,+Hospital+Road,+Murara,+Rangia,+Assam'
    },
    {
      type: 'Branch Office',
      city: 'Jorhat',
      address: 'Garmur, Jorhat, No-2 Bamun Gaon, Near Jorhat Engineering College, Jorhat, Assam - 785007',
      isHeadOffice: false,
      mapLink: 'https://maps.google.com/?q=Near+Jorhat+Engineering+College,+Jorhat,+Assam'
    }
  ];

  return (
    <div className="font-sans text-slate-900 bg-[#0f172a] min-h-screen relative overflow-hidden">
      
      {/* --- INJECTED ANIMATION CSS --- */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0;
            transform: translateY(30px) scale(0.98);
            filter: blur(10px); }
          to { opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);}
        }
        .animate-enter {
          animation: fadeInUp 1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          opacity: 0; /* Start hidden */
          will-change: opacity, transform, filter;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>


      {/* --- PREMIUM BACKGROUND (Matching Home) --- */}
<div className="absolute inset-0 overflow-hidden pointer-events-none animate-enter">
            
            {/* Deep Blue Top Right */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-800/40 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
            
            {/* Rich Purple Bottom Left */}
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/50 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4"></div>
            
            {/* Bright Indigo Center-Left Highlight */}
            <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-indigo-500/30 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/4"></div>
            
            {/* Subtle Cyan Center-Right Highlight for depth */}
            <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-cyan-600/20 rounded-full blur-[80px] translate-x-1/4"></div>
            
            {/* Base Gradient Overlay to smooth blending */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0f172a]/20 to-[#1e293b]/90"></div>
</div>

      <div className="container mx-auto px-4 relative z-10 py-20 lg:py-28">
        
        {/* Section Heading */}
        <div className="mb-20 text-center animate-enter">
           <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-200 text-xs font-bold tracking-widest uppercase mb-4 mt-4 backdrop-blur-sm">
             Our Network
           </span>
           <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight drop-shadow-xl">
             Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300/80">
                Presence
              </span>
           </h2>
           <p className="text-lg text-slate-300 max-w-2xl mx-auto font-semibold leading-relaxed">
             Strategically located to serve you better across the region. Connecting key hubs for seamless logistics.
           </p>
        </div>

        {/* Branches Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-24 max-w-6xl mx-auto">
          {branches.map((branch, index) => (
            <div 
              key={index} 
              className={`group relative flex flex-col h-full rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-2 animate-enter ${
                branch.isHeadOffice 
                  ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.15)] delay-200' 
                  : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 backdrop-blur-md shadow-lg delay-100'
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Highlight Glow for Head Office */}
              {branch.isHeadOffice && (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-50 pointer-events-none"></div>
              )}

              {/* Card Header */}
              <div className={`p-8 relative z-10 ${branch.isHeadOffice ? 'border-b border-blue-500/20' : 'border-b border-white/5'}`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className={`text-2xl font-bold tracking-tight mb-3 ${branch.isHeadOffice ? 'text-white' : 'text-slate-100'}`}>
                      {branch.city}
                    </h3>
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      branch.isHeadOffice 
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/40' 
                        : 'bg-slate-700 text-slate-300 border border-slate-600'
                    }`}>
                      {branch.type}
                    </span>
                  </div>
                  <div className={`p-3 rounded-xl ${
                    branch.isHeadOffice 
                      ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg' 
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}>
                    <BuildingIcon />
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-8 flex-grow flex flex-col justify-between relative z-10">
                <div className="flex items-start gap-4 mb-8">
                  <div className={`mt-1 flex-shrink-0 ${branch.isHeadOffice ? 'text-blue-400' : 'text-slate-500'}`}>
                    <MapPinIcon />
                  </div>
                  <p className={`leading-relaxed text-sm md:text-base ${branch.isHeadOffice ? 'text-slate-300' : 'text-slate-400'}`}>
                    {branch.address}
                  </p>
                </div>

                {/* Action Button */}
                <a 
                  href={branch.mapLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`w-full py-4 px-6 rounded-xl text-sm font-bold text-center transition-all duration-300 flex items-center justify-center gap-3 ${
                    branch.isHeadOffice
                      ? 'bg-white text-blue-900 hover:bg-blue-50 shadow-xl'
                      : 'bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <MapPinIcon />
                  View Location
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Network Stats Bar */}
        <div className="max-w-5xl mx-auto animate-enter delay-300">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
             
            {/* Decorative Shine */}
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-transparent via-transparent to-blue-500/10 pointer-events-none"></div>

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-10 md:gap-4 text-center md:text-left">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">Expanding Network</h3>
                <p className="text-slate-400 text-sm md:text-base max-w-sm leading-relaxed">
                  From our Head Office in Guwahati to key hubs in Jorhat and Rangia, we are seamlessly connecting Assam.
                </p>
              </div>
              
              <div className="flex gap-8 md:gap-16 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-10">
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-blue-300 to-indigo-300 mb-1 group-hover:scale-110 transition-transform">3+</div>
                  <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500">Key Hubs</div>
                </div>
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-blue-300 to-indigo-300 mb-1 group-hover:scale-110 transition-transform">24/7</div>
                  <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500">Operations</div>
                </div>
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-blue-300 to-indigo-300 mb-1 group-hover:scale-110 transition-transform">100%</div>
                  <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500">Coverage</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Branches;