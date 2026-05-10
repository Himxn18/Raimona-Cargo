import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Button from '../components/Button'
import QRCode from "react-qr-code"

const Invoice = () => {
    const { id } = useParams()
    const [order, setOrder] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchInvoice = async () => {
            try {
                const response = await fetch(`https://transport-backend-i5go.onrender.com/api/invoice/${id}`)
                if (response.ok) {
                    const data = await response.json()
                    setOrder(data)
                } else {
                    console.error("Order not found")
                }
            } catch (error) {
                console.error("Error fetching invoice:", error)
            } finally {
                setLoading(false)
            }
        }
        fetchInvoice()
    }, [id])

    const handlePrint = () => {
        window.print()
    }

    // Helper to format date
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A'
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
        })
    }

    if (loading) return (
        <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
            <div className="animate-spin h-12 w-12 border-4 border-blue-500 rounded-full border-t-transparent"></div>
        </div>
    )

    if (!order) return (
        <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center text-center">
            <h2 className="text-3xl font-bold text-white mb-2">Invoice Not Found</h2>
            <p className="text-slate-400 mb-6">The requested booking ID does not exist.</p>
            <Link to="/" className="text-blue-400 hover:text-blue-300">Return Home</Link>
        </div>
    )

    // --- GENERATE INVOICE URL ---
    const invoiceUrl = `${window.location.origin}/invoice/${order.order_id}`;

    return (
        <div className="min-h-screen bg-[#0f172a] relative overflow-hidden font-sans text-slate-900 pb-20 pt-24">

            {/* --- ANIMATIONS & PRINT CSS --- */}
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
        .animate-enter { animation: fadeInUpPremium 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards; opacity: 0; }
        .animate-float-1 { animation: floatSlow 8s ease-in-out infinite; }
        .animate-float-2 { animation: floatMedium 10s ease-in-out infinite; }

        @media print {
          body * { visibility: hidden; }
          #invoice-card, #invoice-card * { visibility: visible; }
          #invoice-card {
            position: absolute; left: 0; top: 0; width: 100%;
            margin: 0; padding: 0; box-shadow: none; border: none;
          }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          .no-print { display: none !important; }
        }
      `}</style>

            {/* --- BACKGROUND MESH --- */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-800/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 animate-float-1"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/30 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 animate-float-2"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">

                {/* --- PAGE HEADER --- */}
                <div className="text-center mb-8 animate-enter">
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-[10px] font-bold tracking-widest uppercase mb-3 backdrop-blur-sm">
                        Document Generated
                    </span>
                    <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Booking Invoice</h1>
                    <p className="text-slate-400 mt-2 text-sm">Thank you for shipping with Raimona Cargo.</p>
                </div>

                {/* --- INVOICE CARD --- */}
                <div id="invoice-card" className="max-w-4xl mx-auto bg-white shadow-2xl shadow-black/50 rounded-xl overflow-hidden animate-enter" style={{ animationDelay: '100ms' }}>

                    {/* HEADER SECTION */}
                    <div className="bg-[#1e293b] text-white p-8 md:p-10 relative overflow-hidden">
                        {/* Decorative Pattern */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative z-10">
                            {/* Logo & Brand */}
                            <div className="flex items-center gap-5">
                                <div className="bg-white p-2.5 rounded-lg shadow-lg">
                                    <img
                                        src="https://i.postimg.cc/wjcnSxZ8/image.png"
                                        alt="Raimona Cargo Logo"
                                        className="w-12 h-12 object-contain"
                                    />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold tracking-tight text-white uppercase leading-none">Raimona Cargo</h1>
                                    <p className="text-slate-400 text-[10px] tracking-widest uppercase font-bold mt-1.5">Logistics & Transportation</p>
                                </div>
                            </div>

                            {/* Invoice ID */}
                            <div className="mt-8 md:mt-0 text-left md:text-right">
                                <h2 className="text-4xl font-extrabold tracking-tight text-white/90">INVOICE</h2>
                                <div className="inline-block bg-white/10 px-3 py-1 rounded text-sm font-mono text-blue-200 mt-2 border border-white/5">
                                    #{order.order_id}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* DATE & STATUS BAR */}
                    <div className="bg-slate-50 border-b border-slate-200 px-8 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div className="flex gap-12">
                            <div>
                                <span className="block text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">Date Issued</span>
                                <span className="font-bold text-slate-800 text-lg">{formatDate(order.created_at)}</span>
                            </div>

                        </div>

                        <div className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wide border flex items-center gap-2 ${order.status === 'Delivered' ? 'bg-green-100 text-green-700 border-green-200' :
                                order.status === 'Cancelled' ? 'bg-red-100 text-red-700 border-red-200' :
                                    'bg-amber-50 text-amber-600 border-amber-200'
                            }`}>
                            <span className={`w-2 h-2 rounded-full ${order.status === 'Delivered' ? 'bg-green-500' :
                                    order.status === 'Cancelled' ? 'bg-red-500' :
                                        'bg-amber-500'
                                }`}></span>
                            {order.status}
                        </div>
                    </div>

                    {/* MAIN CONTENT GRID */}
                    <div className="p-8 md:p-12">
                        <div className="grid md:grid-cols-2 gap-12 mb-12">

                            {/* Invoiced To */}
                            <div>
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-100 pb-2">Bill To</h3>
                                <div className="text-slate-800">
                                    <p className="text-2xl font-bold mb-1 text-slate-900">{order.customer?.name || "Guest Client"}</p>
                                    <p className="text-blue-600 font-medium text-sm mb-6">{order.customer?.email}</p>

                                    <div className="space-y-4 text-sm text-slate-600">
                                        <div className="flex items-start gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-400">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                            </div>
                                            <span className="mt-1.5 leading-relaxed">{order.customer?.address || "No Address Provided"}</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-400">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.54 1.06l-1.548.773a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                            </div>
                                            <span className="font-medium">{order.customer?.phone}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-50 rounded-xl p-8 border border-slate-100">
                                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Route Details</h3>
                                <div className="space-y-6">
                                    {/* Pickup */}
                                    <div>
                                        <p className="text-[10px] text-blue-500 uppercase font-bold mb-1">Pickup Address</p>
                                        <p className="text-sm font-bold text-slate-800 leading-relaxed">
                                            {order.shipment?.origin || "N/A"}
                                        </p>
                                    </div>

                                    {/* Divider */}
                                    <div className="h-px bg-slate-200 w-full"></div>

                                    {/* Destination */}
                                    <div>
                                        <p className="text-[10px] text-purple-500 uppercase font-bold mb-1">Destination Address</p>
                                        <p className="text-sm font-bold text-slate-800 leading-relaxed">
                                            {order.shipment?.destinationAddress || "N/A"}
                                        </p>
                                    </div>

                                    {/* Description */}
                                    <div className="pt-4 mt-4 border-t border-slate-200">
                                        <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Cargo Description</p>
                                        <p className="text-slate-600 text-sm italic">
                                            "{order.shipment?.description || "General Cargo"}"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ORDER TABLE */}
                        <div className="border border-slate-200 rounded-xl overflow-hidden mb-12">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold tracking-wider">
                                    <tr>
                                        <th className="py-4 px-6 border-b border-slate-200">Service Description</th>
                                        <th className="py-4 px-6 text-right border-b border-slate-200">Details / Qty</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white">
                                    <tr>
                                        <td className="py-6 px-6">
                                            <p className="font-bold text-slate-800 text-sm">
                                                {order.shipment?.type === 'weight' ? 'Standard Delivery Service' : 'Standard Delivery Service'}
                                            </p>
                                            <p className="text-xs text-slate-500 mt-1">
                                                {order.shipment?.type === 'weight' ? 'Charged by total weight (KG)' : 'Charged by box count'}
                                            </p>
                                        </td>
                                        <td className="py-6 px-6 text-right">
                                            <span className="font-bold text-slate-900 text-lg bg-slate-100 px-4 py-1.5 rounded-lg">
                                                {order.shipment?.details}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        {/* FOOTER & QR CODE */}
                        <div className="flex flex-col md:flex-row justify-between items-end gap-8 pt-8 border-t border-slate-100">
                            <div className="text-left">
                                <p className="font-bold text-slate-800 text-sm">Thank you for your business.</p>
                                <p className="text-xs text-slate-500 mt-1 max-w-xs leading-relaxed">
                                    For tracking updates or questions concerning this invoice, please contact support at <span className="text-blue-500">raimonacargo@gmail.com</span>
                                </p>
                            </div>

                            {/* --- FUNCTIONAL QR CODE --- */}
                            <div className="flex flex-col items-center md:items-end">
                                <div className="bg-white p-2 border border-slate-200 rounded-xl shadow-sm">
                                    <QRCode
                                        value={invoiceUrl}
                                        size={80}
                                        fgColor="#0f172a"
                                    />
                                </div>
                                <p className="text-[9px] tracking-widest font-mono mt-2 text-slate-400 uppercase">
                                    Scan to Download
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* --- ACTION BUTTONS (Hidden in Print) --- */}
                    <div className="no-print bg-slate-50 p-8 border-t border-slate-200 flex flex-col sm:flex-row justify-center gap-5">

                        {/* Custom Animation Styles */}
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

                        <Button
                            onClick={handlePrint}
                            className="
                    group relative overflow-hidden
                    bg-gradient-to-r from-[#234c6a] via-[#4f83a6] to-[#234c6a] 
                    bg-[length:200%_auto] hover:bg-right transition-[background-position] duration-500 ease-out
                    text-white font-bold tracking-wide text-sm px-8 py-3.5 rounded-xl
                    border border-white/10 shadow-lg shadow-[#234c6a]/20 
                    hover:shadow-[#234c6a]/40 
                    flex items-center justify-center gap-3
                "
                        >
                            {/* Icon with "Cute" Wiggle Animation on Hover */}
                            <svg className="w-5 h-5 opacity-90 animate-wiggle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path>
                            </svg>
                            <span>Print / Save as PDF</span>
                        </Button>

                        <Link to="/">
                            <Button
                                className="
                        bg-white text-slate-600 font-bold text-sm px-8 py-3.5 rounded-xl
                        border border-slate-200 shadow-sm
                        hover:border-[#7294ad] hover:text-[#234c6a] hover:bg-slate-50
                        transition-all duration-300
                    "
                            >
                                Back to Home
                            </Button>
                        </Link>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Invoice