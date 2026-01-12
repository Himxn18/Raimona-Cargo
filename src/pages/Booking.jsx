import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Booking = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    productDescription: '',
    orderType: 'box_count',
    weight: '',
    boxCount: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    // Basic Validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.address || !formData.productDescription) {
      alert("Please fill in all required fields.")
      setLoading(false)
      return
    }

    if (formData.orderType === 'weight' && !formData.weight) {
      alert("Please enter the weight.")
      setLoading(false)
      return
    }
    if (formData.orderType === 'box_count' && !formData.boxCount) {
      alert("Please enter the number of boxes.")
      setLoading(false)
      return
    }

    try {
      const minAnimationTime = new Promise(resolve => setTimeout(resolve, 2000));
      const apiCall = fetch('https://transport-backend-i5go.onrender.com/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const [response] = await Promise.all([apiCall, minAnimationTime]);

      // --- NEW ERROR HANDLING START ---
      const contentType = response.headers.get("content-type");
      
      // Check if response is NOT JSON (e.g., HTML error page from a crash)
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text(); // Get the raw text (likely HTML)
        console.error("Non-JSON response from server:", text);
        throw new Error("Server returned a non-JSON response. Check server logs.");
      }
      // --- NEW ERROR HANDLING END ---

      const data = await response.json()

      if (data.success) {
        navigate(`/invoice/${data.bookingId}`)
      } else {
        alert('Booking failed: ' + (data.error || 'Unknown error')) // Show the actual error message
        setLoading(false)
      }
    } catch (error) {
      console.error('Full Error Details:', error) // Look at this in Console
      alert('Server error. Is Flask running?')
      setLoading(false)
    }
  }

  // --- FULL SCREEN LOADER COMPONENT ---
  if (loading) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0f172a] flex flex-col items-center justify-center overflow-hidden">
        <style>{`
          @keyframes roadAnimation { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
          @keyframes truckBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
          @keyframes windLines { 0% { transform: translateX(100%); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateX(-100%); opacity: 0; } }
          .animate-road-scroll { animation: roadAnimation 1s linear infinite; }
          .animate-truck-idle { animation: truckBounce 0.5s ease-in-out infinite; }
          .animate-wind { animation: windLines 1.5s linear infinite; }
        `}</style>

        <div className="relative w-full max-w-lg h-64 flex flex-col items-center justify-center">
          <div className="absolute top-10 right-20 w-16 h-1 bg-blue-500/30 rounded-full animate-wind"></div>
          <div className="absolute top-16 right-10 w-24 h-1 bg-purple-500/30 rounded-full animate-wind" style={{animationDelay: '0.2s'}}></div>
          
          <div className="z-10 animate-truck-idle">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-32 h-32 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)] transform -scale-x-100">
               <path fill="#1e293b" d="M6,22 L44,22 C45.1046,22 46,22.8954 46,24 L46,44 L6,44 L6,22 Z"/>
               <rect x="6" y="28" width="40" height="4" fill="#3b82f6" />
               <path fill="#0f172a" d="M48,30 L54.5,30 C56.433,30 58,31.567 58,33.5 L58,44 L48,44 L48,30 Z"/>
               <path fill="#60a5fa" d="M48,32 L54,32 L54,36 L48,36 Z"/>
               <circle cx="14" cy="44" r="5" fill="#0f172a"/><circle cx="14" cy="44" r="2" fill="#475569"/>
               <circle cx="40" cy="44" r="5" fill="#0f172a"/><circle cx="40" cy="44" r="2" fill="#475569"/>
               <circle cx="54" cy="44" r="5" fill="#0f172a"/><circle cx="54" cy="44" r="2" fill="#475569"/>
            </svg>
          </div>

          <div className="w-96 h-1 bg-slate-700/50 mt-2 relative overflow-hidden rounded-full">
            <div className="absolute top-0 left-0 w-[200%] h-full flex gap-12 animate-road-scroll">
               {[...Array(12)].map((_, i) => ( <div key={i} className="w-8 h-full bg-slate-600"></div> ))}
            </div>
          </div>

          <h3 className="mt-8 text-2xl font-bold text-white tracking-tight">Processing Shipment</h3>
          <p className="text-slate-400 mt-2 animate-pulse">Generating your invoice...</p>
        </div>
      </div>
    )
  }

  // --- MAIN UI ---
  return (
    <div className="min-h-screen bg-[#0f172a] relative overflow-hidden font-sans text-slate-300">
      
      {/* --- ANIMATIONS & BACKGROUND --- */}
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

      {/* Background Mesh */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-800/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 animate-float-1"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/30 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 animate-float-2"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10 pt-28 pb-20">
        
        {/* Header */}
        <div className="text-center mb-12 animate-enter">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-200 text-xs font-bold tracking-widest uppercase mb-4 backdrop-blur-sm">
             Start Your Order
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-xl">
            Schedule <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300/80"> Your Shipment</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            Fast, secure, and reliable delivery. Fill out the details below to generate your invoice instantly.
          </p>
        </div>

        {/* Form Card (Dark Glassmorphism) */}
        <form 
          onSubmit={handleSubmit} 
          className="max-w-4xl mx-auto bg-white/5 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden border border-white/10 animate-enter"
          style={{ animationDelay: '100ms' }}
        >
          <div className="p-8 md:p-14">
            
            {/* Sender Details */}
            <div className="mb-12">
              <h3 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-8 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 shadow-sm border border-blue-500/20 font-mono">01</span> 
                Sender Information
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                 {/* Full Name */}
                 <div className="relative group">
                    <label className="block mb-2 text-xs font-bold text-slate-400 uppercase tracking-wide">Full Name</label>
                    <div className="relative">
                        <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required 
                            className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-slate-600 hover:bg-slate-900/70" 
                            placeholder="John Doe"/>
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
                        </div>
                    </div>
                 </div>

                 {/* Email */}
                 <div className="relative group">
                    <label className="block mb-2 text-xs font-bold text-slate-400 uppercase tracking-wide">Email Address</label>
                    <div className="relative">
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required 
                            className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-slate-600 hover:bg-slate-900/70" 
                            placeholder="name@example.com"/>
                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
                         </div>
                    </div>
                 </div>

                 {/* Phone */}
                 <div className="relative group">
                    <label className="block mb-2 text-xs font-bold text-slate-400 uppercase tracking-wide">Phone Number</label>
                    <div className="relative">
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required 
                            className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-slate-600 hover:bg-slate-900/70" 
                            placeholder="+91..."/>
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                        </div>
                    </div>
                 </div>

                 {/* Address */}
                 <div className="relative group">
                    <label className="block mb-2 text-xs font-bold text-slate-400 uppercase tracking-wide">Pickup Address</label>
                    <div className="relative">
                        <input type="text" name="address" value={formData.address} onChange={handleChange} required 
                            className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-slate-600 hover:bg-slate-900/70" 
                            placeholder="Complete Address"/>
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                        </div>
                    </div>
                 </div>
              </div>
            </div>

            <div className="h-px bg-white/10 mb-12"></div>

            {/* Cargo Details */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-purple-400 uppercase tracking-wider mb-8 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 shadow-sm border border-purple-500/20 font-mono">02</span> 
                Cargo Details
              </h3>
              
              <div className="grid md:grid-cols-2 gap-8">
                 <div className="md:col-span-2 relative">
                    <label className="block mb-2 text-xs font-bold text-slate-400 uppercase tracking-wide">Item Description</label>
                    <textarea name="productDescription" value={formData.productDescription} onChange={handleChange} required rows="3" 
                        className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-white placeholder-slate-600 hover:bg-slate-900/70 resize-none" 
                        placeholder="Briefly describe what you are shipping..."/>
                 </div>
                 
                 {/* Measurement Card */}
                 <div className="bg-white/5 p-6 rounded-2xl md:col-span-2 border border-white/10 relative overflow-hidden">
                    <div className="grid md:grid-cols-2 gap-6 items-end relative z-10">
                       <div>
                          <label className="block mb-3 text-sm font-bold text-slate-300">Measurement Type</label>
                          <div className="flex gap-2 p-1 bg-slate-900/50 border border-slate-700 rounded-xl">
                            <button type="button" 
                                onClick={() => setFormData(prev => ({ ...prev, orderType: 'box_count' }))}
                                className={`flex-1 py-2 px-3 rounded-lg text-sm font-bold transition-all ${formData.orderType === 'box_count' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>
                                📦 Box Count
                            </button>
                            <button type="button" 
                                onClick={() => setFormData(prev => ({ ...prev, orderType: 'weight' }))}
                                className={`flex-1 py-2 px-3 rounded-lg text-sm font-bold transition-all ${formData.orderType === 'weight' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>
                                ⚖️ Weight
                            </button>
                          </div>
                       </div>
                       
                       <div>
                          <label className="block mb-2 text-xs font-bold text-slate-400 uppercase tracking-wide">
                              {formData.orderType === 'weight' ? 'Total Weight' : 'Total Boxes'}
                          </label>
                          <div className="relative">
                            <input 
                                type="number" 
                                name={formData.orderType === 'weight' ? 'weight' : 'boxCount'} 
                                value={formData.orderType === 'weight' ? formData.weight : formData.boxCount} 
                                onChange={handleChange} 
                                className="w-full pl-4 pr-12 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner font-bold text-white text-lg placeholder-slate-600" 
                                placeholder="0"
                            />
                            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-500 font-bold">
                                {formData.orderType === 'weight' ? 'KG' : 'BOX'}
                            </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
            </div>

            {/* --- ACTION AREA --- */}
            <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-xs text-slate-500 font-medium">
                <span className="text-red-400 text-lg align-middle mr-1">*</span> 
                All fields required for digital invoicing.
              </p>

              {/* Place this <style> block inside the return statement, preferably near the top or just before the button */}
<style>{`
  @keyframes wiggle {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(-12deg); }
    75% { transform: rotate(12deg); }
  }
  .group:hover .animate-wiggle {
    animation: wiggle 0.4s ease-in-out;
  }
`}</style>

<button 
  type="submit" 
  className="
    w-full md:w-auto px-10 py-4 rounded-xl 
    group relative overflow-hidden
    
    /* GRADIENT ANIMATION (Matches Invoice Button) */
    bg-gradient-to-r from-[#234c6a] via-[#4f83a6] to-[#234c6a] 
    bg-[length:200%_auto] hover:bg-right transition-[background-position] duration-500 ease-out
    
    /* TEXT & LAYOUT */
    text-white font-bold tracking-wide text-lg flex items-center justify-center gap-3
    
    /* SHADOW & INTERACTION */
    border border-white/10 shadow-xl shadow-[#234c6a]/30 
    hover:shadow-[#234c6a]/50 hover:-translate-y-1 
    focus:ring-4 focus:ring-[#234c6a]/50 transition-all
  "
>
  <span>Confirm & Proceed</span>
  
  {/* ICON WITH WIGGLE ANIMATION */}
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className="h-5 w-5 opacity-90 animate-wiggle" 
    viewBox="0 0 20 20" 
    fill="currentColor"
  >
    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
</button>
            </div>

          </div>
        </form>
      </div>
    </div>
  )
}

export default Booking