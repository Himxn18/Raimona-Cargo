import React, { useEffect, useState } from 'react';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // --- AUTH STATE ---
  const [companyCode, setCompanyCode] = useState(''); 
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  // --- ANIMATION STATE ---
  const [isTyping, setIsTyping] = useState(false); // For Password
  const [isCompanyTyping, setIsCompanyTyping] = useState(false); // For Company ID

  // --- MOCK DATA FOR STATS ---
  const stats = [
    { label: 'Total Orders', value: orders.length, color: 'bg-blue-500', text: 'text-blue-500', icon: '📦' },
    { label: 'Pending', value: orders.filter(o => o.status === 'Pending').length, color: 'bg-amber-500', text: 'text-amber-500', icon: '⏳' },
    { label: 'In Transit', value: orders.filter(o => o.status === 'In Transit').length, color: 'bg-indigo-500', text: 'text-indigo-500', icon: '🚚' },
    { label: 'Delivered', value: orders.filter(o => o.status === 'Delivered').length, color: 'bg-emerald-500', text: 'text-emerald-500', icon: '✅' },
  ];

  // --- LOGIN LOGIC ---
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('https://transport-backend-i5go.onrender.com/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            companyCode: companyCode.trim().toUpperCase(), 
            password: password
        })
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setIsAuthenticated(true);
        fetchOrders();
      } else {
        alert('Invalid Company ID or Password');
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Server error. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  // --- COMPANY ID INPUT HANDLER (Tactile Animation) ---
  const handleCompanyIdChange = (e) => {
    setCompanyCode(e.target.value);
    setIsCompanyTyping(true);
    const timeoutId = setTimeout(() => {
        setIsCompanyTyping(false);
    }, 150);
    return () => clearTimeout(timeoutId);
  };

  // --- PASSWORD INPUT HANDLER (Tactile Animation) ---
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setIsTyping(true);
    const timeoutId = setTimeout(() => {
        setIsTyping(false);
    }, 150);
    return () => clearTimeout(timeoutId);
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch('https://transport-backend-i5go.onrender.com/api/orders');
      const data = await response.json();
      const sortedData = data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      setOrders(sortedData);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      await fetch(`https://transport-backend-i5go.onrender.com/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const updatedOrders = orders.map(order => 
        order.order_id === orderId ? { ...order, status: newStatus } : order
      );
      setOrders(updatedOrders);
    } catch (error) {
      console.error('Update failed:', error);
    }
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-emerald-100 text-emerald-700 border border-emerald-200';
      case 'In Transit': return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'Cancelled': return 'bg-rose-100 text-rose-700 border border-rose-200';
      default: return 'bg-amber-100 text-amber-700 border border-amber-200';
    }
  };
  
  // --- 1. LOGIN SCREEN ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f172a] relative overflow-hidden font-sans pt-20"> 

        <style>{`
        /* PREMIUM ENTRANCE ANIMATION */
        @keyframes fadeInUpPremium {
          0% {
            opacity: 0;
            transform: translateY(40px) scale(0.94);
            filter: blur(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }

        /* GENTLE FLOATING BACKGROUND ANIMATION */
        @keyframes floatSlow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-20px, 20px); }
        }
        @keyframes floatMedium {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -20px); }
        }

        /* LOCK WIGGLE ANIMATION */
        @keyframes wiggle {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-8deg); }
            75% { transform: rotate(8deg); }
        }

        .animate-enter {
          animation: fadeInUpPremium 0.85s cubic-bezier(0.23, 1, 0.32, 1) forwards;
          opacity: 0; 
          will-change: transform, opacity, filter;
        }
        
        .animate-float-1 { animation: floatSlow 8s ease-in-out infinite; }
        .animate-float-2 { animation: floatMedium 10s ease-in-out infinite; }
        .animate-float-3 { animation: floatSlow 12s ease-in-out infinite reverse; }
        
        .typing-wiggle { animation: wiggle 0.2s ease-in-out; }

        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        `}</style>

        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none animate-enter">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-800/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 animate-float-1"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/30 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 animate-float-2"></div>
            <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/4 animate-float-3"></div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/10 w-full max-w-sm relative z-10 animate-enter" style={{ animationDelay: '150ms' }}>
          <div className="text-center mb-10 ">
            <div className="w-20 h-20 bg-white rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg shadow-blue-500/30 p-1">
              <img 
                src="https://i.postimg.cc/wjcnSxZ8/image.png" 
                alt="Raimona Logo" 
                className="w-full h-full object-contain drop-shadow-sm" 
              />
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Admin Portal</h2>
            <p className="text-slate-400 text-sm mt-2 font-semibold">Secure Logistics Management</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            
            {/* --- COMPANY ID FIELD (Tactile Animated) --- */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Company ID</label>
              <div className="relative group">
                <input 
                  type="text" 
                  value={companyCode}
                  onChange={handleCompanyIdChange}
                  className={`
                    w-full pl-10 pr-4 py-3 border text-white rounded-xl focus:outline-none 
                    transition-all duration-150 ease-out font-mono tracking-wider uppercase placeholder-slate-600
                    ${isCompanyTyping 
                        ? 'bg-blue-900/40 border-blue-400 scale-[0.995] shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
                        : 'bg-slate-900/50 border-slate-700 scale-100 hover:bg-slate-900/70 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                    }
                  `}
                  placeholder="CODE-123"
                  required
                />
                
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  {/* Energy Halo */}
                  <div className={`absolute left-2 w-8 h-8 rounded-full bg-blue-500/30 blur-md transition-opacity duration-200 ${isCompanyTyping ? 'opacity-100' : 'opacity-0'}`}></div>
                  
                  {/* Animated Building Icon */}
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className={`relative z-10 h-5 w-5 transition-all duration-200 ${isCompanyTyping ? 'text-blue-300 typing-wiggle' : 'text-slate-500'}`} 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
              </div>
            </div>

            {/* --- PASSWORD FIELD (Tactile Animated) --- */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Passkey</label>
              <div className="relative group">
                <input 
                  type="password" 
                  value={password}
                  onChange={handlePasswordChange}
                  className={`
                    w-full pl-10 pr-4 py-3 border text-white rounded-xl focus:outline-none 
                    transition-all duration-150 ease-out placeholder-slate-600
                    ${isTyping 
                        ? 'bg-blue-900/40 border-blue-400 scale-[0.995] shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
                        : 'bg-slate-900/50 border-slate-700 scale-100 hover:bg-slate-900/70 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                    }
                  `}
                  placeholder="••••••••"
                  required
                />
                
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  {/* Energy Halo */}
                  <div className={`absolute left-2 w-8 h-8 rounded-full bg-blue-500/30 blur-md transition-opacity duration-200 ${isTyping ? 'opacity-100' : 'opacity-0'}`}></div>
                  
                  {/* Animated Lock Icon */}
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className={`relative z-10 h-5 w-5 transition-all duration-200 ${isTyping ? 'text-blue-300 typing-wiggle' : 'text-slate-500'}`} 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
              </div>
            </div>

            <button  
              type="submit" 
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed">
              {loading ? "Verifying..." : "Access Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- 2. MAIN DASHBOARD (Authenticated) ---
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pt-28 pb-10">
      
        <style>{`
        @keyframes fadeInUpPremium {
          0% {
            opacity: 0;
            transform: translateY(40px) scale(0.94);
            filter: blur(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
        .animate-enter {
          /* Using a custom cubic-bezier for that "snap" premium feel */
          animation: fadeInUpPremium 0.85s cubic-bezier(0.23, 1, 0.32, 1) forwards;
          opacity: 0; 
          will-change: transform, opacity, filter;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        `}</style>

      <div className="container mx-auto px-6 animate-enter">
        
        {/* Dashboard Header / Sub-nav */}
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-10 gap-4 animate-enter delay-100">
            <div>
               <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Admin Dashboard</h1>
               <span className="text-xs text-blue-500 font-bold bg-blue-400/40 px-2 py-0.5 rounded border border-blue-400/80">Admin Console</span>
               <p className="text-slate-500 mt-1">Manage orders, update status, and track shipments.</p>
            </div>
            <button 
                onClick={() => setIsAuthenticated(false)} 
                className="bg-white border border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-200 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm hover:shadow-md"
            >
                Sign Out
            </button>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 animate-enter delay-250">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-1 ${stat.color}`}></div>
              <div className="flex justify-between items-start mb-4">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                <span className="text-2xl opacity-80 grayscale group-hover:grayscale-0 transition-all">{stat.icon}</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-extrabold text-slate-800 tracking-tight">{stat.value}</span>
                <span className={`text-xs font-bold mb-1.5 ${stat.text}`}>Orders</span>
              </div>
            </div>
          ))}
        </div>

        {/* Orders Table Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden animate-enter delay-400">
            <div className="px-8 py-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center bg-slate-50/50">
              <div>
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                  Recent Shipments
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                </h3>
              </div>
              <span className="mt-4 sm:mt-0 text-xs font-bold text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                {orders.length} Records Found
              </span>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                          <th className="px-8 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Order ID</th>
                          <th className="px-8 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</th>
                          <th className="px-8 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Destination</th>
                          <th className="px-8 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                          <th className="px-8 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                    {orders.map((order) => (
                        <tr key={order.order_id} className="hover:bg-blue-50/40 transition-colors group">
                          <td className="px-8 py-5 font-mono text-sm font-semibold text-slate-600 group-hover:text-blue-600">
                            #{order.order_id}
                          </td>
                          <td className="px-8 py-5">
                              <div className="flex flex-col">
                                <span className="font-bold text-slate-800">{order.customer?.name}</span>
                                <span className="text-xs text-slate-400 font-mono mt-0.5">{order.customer?.phone}</span>
                              </div>
                          </td>
                          <td className="px-8 py-5">
                              <div className="flex flex-col max-w-xs">
                                <span className="text-sm text-slate-700 font-medium truncate">
                                  {order.shipment?.destination}
                                </span>
                                <span className="text-xs text-slate-400 truncate mt-0.5" title={order.shipment?.details}>
                                  {order.shipment?.details}
                                </span>
                              </div>
                          </td>
                          <td className="px-8 py-5">
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border shadow-sm ${getStatusStyles(order.status)}`}>
                                {order.status}
                              </span>
                          </td>
                          <td className="px-8 py-5">
                             <div className="relative inline-block w-40">
                                <select 
                                  value={order.status}
                                  onChange={(e) => updateStatus(order.order_id, e.target.value)}
                                  className="appearance-none w-full bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 block px-3 py-2 pr-8 cursor-pointer hover:border-blue-300 transition-all shadow-sm"
                                >
                                  <option value="Pending">Pending</option>
                                  <option value="In Transit">In Transit</option>
                                  <option value="Delivered">Delivered</option>
                                  <option value="Cancelled">Cancelled</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                             </div>
                          </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                
                {orders.length === 0 && (
                  <div className="py-24 text-center">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl shadow-inner">📦</div>
                    <h3 className="text-lg font-bold text-slate-700">No Orders Yet</h3>
                    <p className="text-slate-400 text-sm mt-1">New shipments will appear here automatically.</p>
                  </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;