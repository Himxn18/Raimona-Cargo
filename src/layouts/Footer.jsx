import React from 'react';
import { Link } from 'react-router-dom';
import logoImage from '../assets/image.png'; 

const Footer = () => {
  
  // --- 🔧 UPDATE YOUR DETAILS HERE ---
  const developers = [
    { name: "Dimpal Baishya", linkedin: "https://www.linkedin.com/in/dimpal-baishya-a008a1249/" },
    { name: "Himan Kashyap", linkedin: "https://www.linkedin.com/in/himan-kashyap-1278492a1/" },
    { name: "Jishnujit Sharma", linkedin: "https://www.linkedin.com/in/jishnujit-sharma-688b60248/" }
  ];

  return (
    <footer className="relative bg-[#0f172a] text-slate-300 overflow-hidden font-sans border-t border-white/5">
      
      {/* --- CSS FOR THE FLOWING BORDER ANIMATION --- */}
      <style>{`
        @keyframes border-flow {
          0% { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }
        .animate-border-flow {
          background-size: 300% 300%;
          animation: border-flow 6s linear infinite;
        }
      `}</style>

      {/* --- BACKGROUND MESH --- */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-900/30 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4"></div>
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-900/30 rounded-full blur-[120px] translate-y-1/3 translate-x-1/4"></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* 1. Company Info & Logo */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3 group w-fit">
              <div className="relative overflow-hidden rounded-xl bg-white/5 p-2 backdrop-blur-sm border border-white/10 group-hover:border-blue-500/30 transition-all duration-300">
                <img 
                    src={logoImage} 
                    alt="Raimona Logo" 
                    className="w-8 h-8 object-contain transform group-hover:scale-110 transition-transform duration-300" 
                />
              </div>
              <div>
                <span className="block text-xl font-bold text-white tracking-tight group-hover:text-blue-100 transition-colors">Raimona Cargo</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Logistics Partner</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              Your trusted partner in logistics and transportation solutions across the Northeast. Delivering excellence, speed, and reliability since day one.
            </p>
            <div className="flex gap-4 pt-2">
                {['fb'].map((social, i) => (
                    <a key={i} href="https://www.facebook.com/people/Raimona-Cargo/61570923267796/" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all duration-300">
                        <span className="text-xs font-bold capitalize">{social[0]}</span>
                    </a>
                ))}
            </div>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-blue-500 rounded-full"></span>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'About Company', path: '/about' },
                { name: 'Our Services', path: '/services' },
                { name: 'Book a Shipment', path: '/booking' },
                { name: 'Branch Network', path: '/branches' },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-sm hover:text-blue-400 transition-all duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-slate-600 rounded-full group-hover:bg-blue-400 group-hover:w-2 transition-all"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-indigo-500 rounded-full"></span>
              Our Expertise
            </h3>
            <ul className="space-y-3 text-sm">
                {[
                    'Road Transportation',
                    'Warehousing Solutions',
                    'Express Delivery',
                    'Supply Chain Management',
                    'Cold Chain Logistics'
                ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 group cursor-default">
                        <svg className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 mt-0.5 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="group-hover:text-slate-200 transition-colors">{item}</span>
                    </li>
                ))}
            </ul>
          </div>

          {/* 4. Contact Us */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-purple-500 rounded-full"></span>
              Get in Touch
            </h3>
            <ul className="space-y-5">
              <li>
                <a href="mailto:raimonacargo@gmail.com" className="flex items-start gap-4 group">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 group-hover:bg-blue-500/20 group-hover:text-blue-400 group-hover:border-blue-500/30 transition-all duration-300 shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-0.5 group-hover:text-blue-400 transition-colors">Email Support</span>
                    <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">raimonacargo@gmail.com</span>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-4 group">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 group-hover:bg-green-500/20 group-hover:text-green-400 group-hover:border-green-500/30 transition-all duration-300 shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-0.5 group-hover:text-green-400 transition-colors">Call Us</span>
                    <div className="flex flex-col text-sm font-medium text-slate-300 gap-1">
                        <a href="tel:+919401943893" className="hover:text-white transition-colors">+91 94019-43893</a>
                        <a href="tel:+917035776112" className="hover:text-white transition-colors">+91 70357-76112</a>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <a href="https://www.google.com/maps/search/?api=1&query=A.E.C+Road,+Jalukbari,+Guwahati,+Kamrup+Metro,+Assam-781013" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 group-hover:bg-red-500/20 group-hover:text-red-400 group-hover:border-red-500/30 transition-all duration-300 shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-0.5 group-hover:text-red-400 transition-colors">Visit HQ</span>
                    <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors leading-snug block">
                      A.E.C Road, Jalukbari,<br/> Guwahati, Assam-781013
                    </span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* --- FOOTER BOTTOM BAR (Centered Layout) --- */}
        <div className="border-t border-white/10 mt-20 pt-8 flex flex-col-reverse lg:flex-row justify-between items-center gap-6">
          
          {/* 1. Copyright */}
          <div className="text-xs text-slate-500 text-center lg:text-left flex-1">
            <p>© {new Date().getFullYear()} Raimona Cargo. All rights reserved.</p>
          </div>

          {/* 2. DEVELOPER CREDITS (With "Flowing Aurora" Effect) */}
          <div className="relative group flex-shrink-0 order-first lg:order-none">
            
            {/* The Moving Gradient Layer */}
            {/* We added animate-border-flow class here and changed colors for high visibility */}
            <div className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-blue-500 animate-border-flow blur-sm opacity-80 group-hover:opacity-100 group-hover:blur-md transition-all duration-500"></div>
            
            {/* The Main Container */}
            <div className="relative flex items-center bg-[#0f172a] rounded-full px-5 py-2.5 leading-none">
                
                {/* Label */}
                <div className="flex items-center gap-2 pr-4 border-r border-slate-700/50">
                    <svg className="w-4 h-4 text-blue-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                        Developed by
                    </span>
                </div>

                {/* Developers */}
                <div className="flex gap-4 pl-4">
                    {developers.map((dev, index) => (
                        <a 
                            key={index} 
                            href={dev.linkedin} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="group/name flex items-center gap-1.5 transition-transform"
                        >
                            <span className="text-xs font-semibold text-slate-300 group-hover/name:text-transparent group-hover/name:bg-clip-text group-hover/name:bg-gradient-to-r group-hover/name:from-white group-hover/name:to-blue-200 transition-all">
                                {dev.name}
                            </span>
                            <svg className="w-3 h-3 text-slate-500 group-hover/name:text-[#0A66C2] transition-colors" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                            </svg>
                        </a>
                    ))}
                </div>
            </div>
          </div>

          {/* 3. Legal Links (Right on Desktop) */}
          <div className="text-xs text-slate-500 flex justify-center lg:justify-end gap-4 flex-1">
                <Link to="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
                <span className="text-slate-700">•</span>
                <Link to="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
                <span className="text-slate-700">•</span>
                <Link to="/admin" className="hover:text-blue-400 transition-colors flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    Admin Login
                </Link>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer;