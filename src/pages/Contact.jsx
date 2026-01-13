import React, { useState, useEffect } from 'react';
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import emailjs from '@emailjs/browser';

// --- 1. PROFESSIONAL SVG ICONS (Styled) ---
const EmailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
const MapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setIsSending(true);
    
    const SERVICE_ID = "service_wmdgju6"; 
    const TEMPLATE_ID = "template_mn41x1t";
    const PUBLIC_KEY = "fXoAVOiPYiPvjF1_K";

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message
    };
    
    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setIsSending(false);
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      }, (err) => {
        console.log('FAILED...', err);
        alert("Failed to send message. Please try again later.");
        setIsSending(false);
      });
  };

  // --- LOGIC TO CHECK OPENING STATUS ---
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay(); 
      const hour = now.getHours(); 

      const isSunday = day === 0;
      const isBeforeOpening = hour < 9;
      const isAfterClosing = hour >= 17; 

      if (isSunday || isBeforeOpening || isAfterClosing) {
        setIsOpen(false);
      } else {
        setIsOpen(true);
      }
    };

    checkStatus();
    const timer = setInterval(checkStatus, 60000);
    return () => clearInterval(timer);
  }, []);

  const contactInfo = [
    {
      icon: <EmailIcon />,
      title: 'Email',
      details: ['raimonacargo@gmail.com']
    },
    {
      icon: <PhoneIcon />,
      title: 'Phone',
      details: ['+91 94019-43893', '+91 70357-76112', '+91 91016-33217','+91 60039-80421']
    },
    {
      icon: <MapIcon />,
      title: 'Address',
      details: ['A.E.C Road, Jalukbari Guwahati', 'Kamrup Metro, Assam-781013']
    },
    {
      icon: <ClockIcon />,
      title: 'Business Hours',
      details: ['Mon - Sat : 9:00 AM - 5:00 PM', 'Sunday: Closed']
    }
  ]

  return (
    <div className="min-h-screen bg-[#0f172a] relative overflow-hidden font-sans text-slate-200">
      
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


      {/* --- PREMIUM BACKGROUND --- */}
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

      <div className="container mx-auto px-4 mt-10 relative z-10 py-20">
        
        {/* Header */}
        <div className="mb-20 text-center animate-enter">
           <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-200 text-xs font-bold tracking-widest uppercase mb-4 backdrop-blur-sm">
             Get in Touch
           </span>
           <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight drop-shadow-xl">
             Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300/80">
                Us
              </span>
           </h2>
           <p className="text-lg text-slate-300 max-w-2xl mx-auto font-semibold leading-relaxed ">
             We'd love to hear from you. Send us a message or visit our HQ.
           </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto mb-20">
          
          {/* Contact Form */}
          <div className="order-2 lg:order-1 animate-enter delay-100">
            {submitted ? (
              <div className="p-12 text-center bg-white/5 backdrop-blur-md shadow-2xl rounded-3xl border border-green-500/30">
                <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-400 text-5xl border border-green-500/50">✓</div>
                <h3 className="text-3xl font-bold mb-4 text-white">Message Sent!</h3>
                <p className="text-slate-300 text-lg">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-lg p-8 md:p-10 rounded-3xl shadow-2xl border border-white/10">
                <h3 className="text-2xl font-bold mb-8 text-white">Send us a Message</h3>
                
                <div className="space-y-6">
                  <div className="group">
                    <label className="block mb-2 text-sm font-bold text-slate-400 uppercase tracking-wide">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-500 transition-all hover:bg-slate-900/70"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group">
                      <label className="block mb-2 text-sm font-bold text-slate-400 uppercase tracking-wide">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-500 transition-all hover:bg-slate-900/70"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div className="group">
                      <label className="block mb-2 text-sm font-bold text-slate-400 uppercase tracking-wide">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-500 transition-all hover:bg-slate-900/70"
                        placeholder="+91..."
                      />
                    </div>
                  </div>

                  <div className="group">
                    <label className="block mb-2 text-sm font-bold text-slate-400 uppercase tracking-wide">Subject</label>
                    <div className="relative">
                        <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all hover:bg-slate-900/70 appearance-none cursor-pointer"
                        >
                        <option value="" className="bg-slate-900">Select a subject</option>
                        <option value="general" className="bg-slate-900">General Inquiry</option>
                        <option value="quote" className="bg-slate-900">Request a Quote</option>
                        <option value="support" className="bg-slate-900">Customer Support</option>
                        <option value="partnership" className="bg-slate-900">Partnership</option>
                        </select>
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                        </div>
                    </div>
                  </div>

                  <div className="group">
                    <label className="block mb-2 text-sm font-bold text-slate-400 uppercase tracking-wide">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-4 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-500 transition-all hover:bg-slate-900/70 resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <Button type="submit" disabled={isSending} className={`w-full py-4 text-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-xl shadow-blue-500/20 border-none ${isSending ? 'opacity-70 cursor-not-allowed' : ''}`}>
                    {isSending ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Contact Information & Map */}
          <div className="order-1 lg:order-2 space-y-8 animate-enter delay-200">
            
            {/* Info Cards */}
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contactInfo.map((item, index) => (
                  <div 
                    key={index} 
                    className={`bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-blue-500/30 hover:bg-white/10 transition-all duration-300 ${index === 2 || index === 3 ? 'sm:col-span-2' : ''}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600/20 to-indigo-600/20 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/20 flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">{item.title}</h4>
                        <div className="space-y-1">
                          {item.details.map((detail, idx) => {
                             const isEmail = detail.includes('@');
                             const isPhone = detail.includes('+91');
                             return (
                               <div key={idx} className="text-sm">
                                 {isEmail ? (
                                   <a href={`mailto:${detail}`} className="text-slate-400 hover:text-blue-400 transition-colors break-all">{detail}</a>
                                 ) : isPhone ? (
                                   <a href={`tel:${detail.replace(/\s+/g, '')}`} className="text-slate-400 hover:text-blue-400 transition-colors block">{detail}</a>
                                 ) : (
                                   <p className="text-slate-400">{detail}</p>
                                 )}
                               </div>
                             );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Map Section */}
            <div className="w-full mt-12 relative group">
                <div className="absolute inset-0 bg-blue-500/20 rounded-3xl blur-xl group-hover:bg-blue-500/30 transition-all"></div>
                <div className="relative w-full h-[450px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                    
                    <iframe 
                    width="100%" 
                    height="100%" 
                    id="gmap_canvas" 
                    src="https://maps.google.com/maps?q=A.E.C+Road,+Jalukbari,+Guwahati,+Kamrup+Metro,+Assam&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                    frameBorder="0" 
                    scrolling="no" 
                    marginHeight="0" 
                    marginWidth="0"
                    className="w-full h-full filter grayscale-[50%] invert-[0.85] contrast-[1.2] group-hover:filter-none transition-all duration-700 ease-in-out"
                    title="Raimona Cargo Head Office"
                    ></iframe>

                    {/* Dark Glass Floating Card */}
                    <div className="absolute bottom-0 left-0 w-full md:w-80 md:bottom-6 md:left-6 bg-slate-900/90 backdrop-blur-xl p-5 md:rounded-2xl border border-white/10 shadow-2xl">
                    
                        <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-3">
                            <h4 className="text-white font-bold tracking-tight">Head Office</h4>
                            <div className="flex items-center gap-2">
                                <span className={`text-[10px] font-bold uppercase tracking-wider ${isOpen ? 'text-green-400' : 'text-red-400'}`}>
                                    {isOpen ? 'Open Now' : 'Closed'}
                                </span>
                                <span className="relative flex h-2.5 w-2.5">
                                    {isOpen && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>}
                                    <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isOpen ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                </span>
                            </div>
                        </div>

                        <div className="text-xs text-slate-400 mb-4">
                            A.E.C. Road, Jalukbari, Guwahati<br/>
                            <span className="text-slate-500">Mon - Sat: 9am - 5pm</span>
                        </div>

                        <a href="https://www.google.com/maps/search/?api=1&query=A.E.C+Road,+Jalukbari,+Guwahati" target="_blank" rel="noopener noreferrer" className="block">
                            <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2">
                            <span>Get Directions</span>
                            </button>
                        </a>
                    </div>
                </div>
            </div>

          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-24 max-w-4xl mx-auto animate-enter delay-300">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-white">Frequently Asked Questions</h3>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="grid gap-4">
            {[
              { q: 'What are your shipping rates?', a: 'Our rates vary based on destination, weight, and service type. Please contact us for a custom quote.' },
              { q: 'How long does delivery take?', a: 'Delivery times range from 1-2 days for express to 5-7 days for standard shipping.' },
              { q: 'Which areas do you service?', a: 'We specialize in logistics across Northeast India, with extensive coverage throughout Assam and Mizoram.' },
              { q: 'Do you offer door-to-door pickup?', a: 'Yes, we provide convenient door-to-door pickup and delivery services for both commercial and personal shipments.' }
            ].map((faq, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/5 hover:bg-white/10 transition-all">
                <h4 className="text-lg font-bold text-slate-200 mb-2 flex items-center gap-3">
                  <span className="text-blue-400 font-mono text-xl">Q.</span> {faq.q}
                </h4>
                <p className="text-slate-400 leading-relaxed pl-8 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact