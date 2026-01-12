import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

// --- ICONS (Unchanged structure, styling applied in parent) ---
const TruckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" /></svg>
);
const MedicalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
);
const WheatIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const NetworkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
);

const Services = () => {
  const [showAllLocations, setShowAllLocations] = useState(false);
  
  const services = [
    {
      title: 'Veterinary & Poultry Medicine',
      description: 'Our flagship service specializing in the transport of temperature-sensitive animal health products.',
      icon: <MedicalIcon />,
      highlight: true,
      features: ['Daily scheduled deliveries', 'Temperature-conscious transport', 'Priority handling', 'Real-time tracking']
    },
    {
      title: 'Agricultural & Feed Distribution',
      description: 'Reliable logistics support for poultry feed, animal nutrition products, and farming supplies.',
      icon: <WheatIcon />,
      highlight: false,
      features: ['Bulk feed transport', 'Farm-to-market logistics', 'Wide rural coverage', 'Timely distribution']
    },
    {
      title: 'Multi-Branch Distribution',
      description: 'Consistent, scheduled deliveries for companies with multiple branches across the North-East.',
      icon: <NetworkIcon />,
      highlight: false,
      features: ['Consistent schedules', 'Complex route planning', 'End-to-end management', 'Operational excellence']
    },
    {
      title: 'Household & General Cargo',
      description: 'Affordable rates and dependable service for business or individual shipping needs.',
      icon: <TruckIcon />,
      highlight: false,
      features: ['Door-to-door delivery', 'Secure handling', 'Affordable rates', 'Flexible options']
    }
  ];

  const locations = [ 
    "Guwahati","Narayanpur", "Lakhimpur", "Jorhat", "Sivsagar", "Kaliabor", "Tezpur","Rangia", "Nagaon", 
    "Golaghat", "Dhemaji", "Abhayapuri", "Kokrajhar", "Barpeta", "Pathsala", "Nalbari", 
    "Hojai", "Raha", "Jagiroad", "Duliajan", "Sarupathar", "Bokajan", "Dhekiajuli", 
    "Boko", "Chaygaon", "Baihata Chariali", "Shorbhog", "Gossaigaon", "Rajgarh"
  ];

  const clientNetworks = [
     { name: "Varsha Multitech ", color: "blue", locations: "Covering all branches across North-East India" },
     { name: "Varsha Labs LLP", color: "cyan", locations: "Covering all branches across North-East India" },
     { name: "Baramati Agro Ltd", color: "purple", locations: "Kaliabor, Golaghat, Sarupathar, Duliajan, Narayanpur, Sivsagar, Jorhat..." },
     { name: "ABIS Foods & Protein Pvt Ltd", color: "emerald", locations: "Rajgarh, Sivsagar, Jorhat, Narayanpur, Golaghat, Bokajan..." },
     { name: "Premium Chicks Feed Pvt Ltd", color: "indigo", locations: "Covering all branches across Assam" }
  ];
  
  const displayedLocations = showAllLocations ? locations : locations.slice(0, 15);

  // Helper to map color names to Tailwind classes for dark mode
  const getColorClasses = (color) => {
    const map = {
        blue: 'border-blue-500/50 bg-blue-400/20 text-blue-300',
        cyan: 'border-cyan-500/50 bg-cyan-400/20 text-cyan-300',
        emerald: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300',
        purple: 'border-purple-500/50 bg-purple-400/20 text-purple-300',
        indigo: 'border-indigo-500/50 bg-indigo-400/20 text-indigo-300',
    };
    return map[color] || map.blue;
  };

  return (
    <div className="font-sans text-slate-300 bg-[#0f172a] min-h-screen relative overflow-hidden">
        
      {/* --- INJECTED ANIMATION CSS --- */}
      <style>{`
        @keyframes fadeInUpPremium {
          0% { opacity: 0; transform: translateY(40px) scale(0.96); filter: blur(10px); }
          100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-20px, 20px); }
        }
        @keyframes floatMedium {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -20px); }
        }
        @keyframes wiggle {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-10deg); }
            75% { transform: rotate(10deg); }
        }
        .animate-enter { animation: fadeInUpPremium 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards; opacity: 0; }
        .animate-float-1 { animation: floatSlow 8s ease-in-out infinite; }
        .animate-float-2 { animation: floatMedium 10s ease-in-out infinite; }
        .group:hover .animate-wiggle { animation: wiggle 0.4s ease-in-out; }
      `}</style>

      {/* --- BACKGROUND MESH (Matches Home) --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-800/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/30 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4"></div>
          <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/4"></div>
      </div>

      {/* 1. Header Section */}
      <div className="relative pt-32 pb-20 container mx-auto px-4 z-10 text-center animate-enter">
        <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-200 text-xs font-bold tracking-widest uppercase mb-4 backdrop-blur-sm">
            What We Do
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight text-white">
            Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300/80">Logistics Solutions</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-semibold leading-relaxed">
            Tailored to your needs. Specialized in Veterinary, Agricultural, and Commercial Transport across the Northeast.
        </p>
      </div>

      <div className="container mx-auto px-4 pb-24 relative z-20">
        
        {/* 2. Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-24 animate-enter delay-150">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`group relative p-8 rounded-3xl transition-all duration-300 hover:-translate-y-1 border backdrop-blur-md ${
                service.highlight 
                ? 'bg-white/10 border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.15)]' 
                : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10 shadow-lg'
              }`}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${
                service.highlight 
                ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30' 
                : 'bg-slate-800 text-slate-400 group-hover:bg-blue-600 group-hover:text-white'
              }`}>
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-200 transition-colors">{service.title}</h3>
              <p className="text-slate-400 mb-8 leading-relaxed font-semibold">
                {service.description}
              </p>
              
              <div className="bg-black/20 rounded-2xl p-6 border border-white/5">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Key Features</h4>
                <ul className="grid grid-cols-1 gap-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm font-medium text-slate-300">
                      <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center mr-3 text-green-400 text-xs">✓</div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Client Distribution Network */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden mb-24 animate-enter delay-250 shadow-2xl">
          <div className="bg-gradient-to-r from-slate-900 via-[#1e293b] to-slate-900 p-10 md:p-14 text-center relative overflow-hidden border-b border-white/5">
             <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
             
             <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white relative z-10">Specialized Distribution Network</h3>
             <p className="text-slate-400 text-lg relative z-10 max-w-2xl mx-auto font-semibold">Trusted partners for major Veterinary and Poultry Medicine Suppliers.</p>
          </div>
          
          <div className="p-8 md:p-12">
            <div className="grid gap-4">
              {clientNetworks.map((client, index) => {
                const styles = getColorClasses(client.color);
                return (
                    <div key={index} className={`p-6 rounded-2xl border-l-4 bg-white/5 hover:bg-white/10 transition-all ${styles.split(' ')[0]} ${styles.split(' ')[1].replace('/50','/5')}`}>
                      <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <div className="md:w-1/3">
                          <h4 className="font-bold text-lg text-white">{client.name}</h4>
                          <span className={`inline-block mt-2 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-current bg-opacity-10 ${styles.split(' ')[2]}`}>
                            Partner
                          </span>
                        </div>
                        <div className="md:w-2/3 border-t md:border-t-0 md:border-l border-white/10 pt-3 md:pt-0 md:pl-6">
                          <p className="text-sm text-slate-400 leading-relaxed">
                            <span className="font-semibold text-[#86b1f3] mr-2">Active Routes:</span>
                            {client.locations}
                          </p>
                        </div>
                      </div>
                    </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* 4. Coverage Area (Tag Cloud) */}
        <div className="max-w-4xl mx-auto text-center animate-enter delay-300">
          <h3 className="text-3xl font-bold text-white mb-8">Our Extensive Coverage</h3>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {displayedLocations.map((loc, index) => (
              <span 
                key={index} 
                className="px-4 py-2 bg-white/5 border border-white/10 text-slate-300 rounded-full text-sm font-medium hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-white hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all cursor-default select-none backdrop-blur-sm"
              >
                {loc}
              </span>
            ))}
            <button 
              onClick={() => setShowAllLocations(!showAllLocations)}
              className="px-4 py-2 bg-blue-600/20 text-blue-300 rounded-full text-sm font-bold border border-blue-500/30 hover:bg-blue-600 hover:text-white transition-all cursor-pointer"
            >
              {showAllLocations ? "- Show Less" : `+ ${locations.length - 15} More Locations`}
            </button>
          </div>
          
          <div>
            <Link to="/booking">
  <Button
  size="lg"
  variant="outline"
  className="
    w-full sm:w-auto 
    /* Gradient: Lighter and more visible glass background */
    bg-gradient-to-r from-cyan-500/10 to-blue-500/10 
    hover:from-cyan-500/20 hover:to-blue-500/20 
    
    /* Border: Brighter cyan border to define the shape */
    border border-cyan-400/50 hover:border-cyan-300/80 
    
    /* Text & Layout */
    text-cyan-50 font-bold tracking-wide 
    
    /* Glow/Shadow: Creates the visibility against dark bg */
    backdrop-blur-md 
    shadow-[0_0_15px_rgba(6,182,212,0.2)] 
    hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] 
    
    /* Interaction */
    transition-all duration-300 ease-in-out
  "
>
  Book Shipment
</Button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Services;