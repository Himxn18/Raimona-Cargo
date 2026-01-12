import React from 'react'

const ClientsSection = () => {
  const clients = [
    { name: 'Varsha Multitech', location: 'Bangalore', logo: '🏢' },
    { name: 'R.R. Animal Health Care', location: 'Hyderabad', logo: '🏪' },
    { name: 'Global Chemical LTD', location: 'Kolkata', logo: '🏬' },
    { name: 'Novel Links', location: 'Karnataka', logo: '🏤' },
    { name: 'Varsha Labs LLP', location: 'Bangalore', logo: '🔬' },
    { name: 'Sunit Medicos', location: 'Guwahati', logo: '🏥' },
    { name: 'Bharat Medicos', location: 'Guwahati', logo: '🩺' },
    { name: 'Lokapriya Drug Distributors', location: 'Guwahati', logo: '🚛' }
  ]

  return (
    <section className="py-20 relative z-10">
      
      {/* Background Glow for this section to separate it slightly */}
      <div className="absolute inset-0  pointer-events-none -z-10"></div>

      <div className="container mx-auto px-4">
        
        {/* --- SECTION HEADING --- */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-blue-400 font-bold tracking-widest text-xs uppercase mb-2 block">Our Partners</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
              Trusted by Leading Companies
            </h2>
            <p className="text-slate-400 text-lg font-semibold leading-relaxed">
              We are proud to serve industry leaders across the pharmaceutical and agricultural sectors.
            </p>
        </div>
        
        {/* --- CLIENTS GRID --- */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {clients.map((client, index) => (
            <div 
              key={index}
              className="group relative p-6 flex flex-col items-center justify-center text-center rounded-2xl transition-all duration-300
                bg-white/5 border border-white/5 backdrop-blur-sm
                hover:bg-white/10 hover:border-blue-500/30 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(59,130,246,0.15)]"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 mb-4 rounded-full bg-slate-800/50 flex items-center justify-center text-3xl shadow-inner border border-white/5 group-hover:scale-110 group-hover:bg-blue-900/20 group-hover:border-blue-500/30 transition-all duration-300">
                {client.logo}
              </div>
              
              {/* Name */}
              <h3 className="text-sm md:text-base font-bold text-slate-200 group-hover:text-white transition-colors mb-2">
                {client.name}
              </h3>

              {/* Location Badge */}
              {client.location && (
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-800 text-slate-400 border border-slate-700 group-hover:border-blue-500/30 group-hover:text-blue-300 transition-colors">
                  {client.location}
                </span>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default ClientsSection