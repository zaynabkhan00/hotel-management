import React, { useEffect, useState } from 'react';
import {
    Download,
    ChevronDown,
    FileText,
    ShieldCheck,
    CreditCard,
    DollarSign,
    CheckCircle,
    Loader2
} from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import axios from 'axios';

const GuestBilling = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedRow, setExpandedRow] = useState(null);

    useEffect(() => {
        const fetchInvoices = async () => {
            const userId = sessionStorage.getItem('userId');
            if (!userId) {
                setLoading(false);
                return;
            }
            try {
                const res = await axios.get(`http://localhost:3000/invoices/guest/${userId}`);
                if (res?.data?.data) {
                    setTransactions(res.data.data);
                }
            } catch (e) {
                console.error("Error fetching invoices:", e);
            } finally {
                setLoading(false);
            }
        };
        fetchInvoices();
    }, []);

    const totalOutstanding = transactions
        .filter(t => t.paymentStatus?.toLowerCase() === 'unpaid')
        .reduce((sum, t) => sum + (Number(t.totalAmount) || 0), 0);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-24 space-y-4">
                <Loader2 className="w-10 h-10 text-[#C9A24D] animate-spin" />
                <p className="text-gray-400 font-serif italic text-lg">Accessing your digital folio...</p>
            </div>
        );
    }

    return (
        <div className="p-4 space-y-12 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-left">
                <div>
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">Folio & Payments</h1>
                    <p className="text-gray-500 text-sm">Review your sanctuary investments and digital records.</p>
                </div>
                <div className="flex items-center gap-2 text-indigo-600 bg-indigo-50 px-5 py-2 rounded-full border border-indigo-100 text-[10px] font-black uppercase tracking-widest">
                    <ShieldCheck size={16} /> Secure Transaction Ledger
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Summary Card */}
                <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
                    <Card className="rounded-[2rem] bg-white text-[#0B1C2D] overflow-hidden shadow-xl border border-gray-100 relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A24D]/10 rounded-full -mr-16 -mt-16" />
                        <CardBody className="p-10 space-y-10 relative z-10 text-left">
                            <div className="space-y-3">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Outstanding Investment</p>
                                <h2 className="text-6xl font-serif font-bold text-[#0B1C2D]">${totalOutstanding.toLocaleString()}</h2>
                            </div>

                            <Button
                                disabled={totalOutstanding === 0}
                                className="w-full py-5 bg-[#0B1C2D] text-white hover:bg-[#152e4a] transition-all font-black uppercase tracking-[0.2em] text-[10px] rounded-xl shadow-lg disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                Reconcile Balance
                            </Button>

                            <div className="flex items-center gap-3 p-5 bg-gray-50 rounded-2xl border border-gray-100 text-[10px] text-gray-500 italic leading-relaxed">
                                <CheckCircle size={18} className="text-[#C9A24D] shrink-0" />
                                Your financial data is encrypted and managed with utmost discretion.
                            </div>

                            <div className="space-y-5 pt-8 border-t border-gray-100">
                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Authenticated Methods</p>
                                <div className="flex gap-4">
                                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 text-[#0B1C2D]">
                                        <CreditCard size={20} />
                                    </div>
                                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 text-[#0B1C2D]">
                                        <DollarSign size={20} />
                                    </div>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </div>

                {/* Transactions Detail */}
                <div className="lg:col-span-8 space-y-8 text-left">
                    <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">Digital Statement History</h2>
                    {transactions.length > 0 ? (
                        <div className="space-y-6">
                            {transactions.map((inv, idx) => (
                                <Card key={inv._id} className="rounded-[1.5rem] border border-gray-100 shadow-sm bg-white overflow-hidden hover:border-[#C9A24D]/30 transition-all group">
                                    <div
                                        onClick={() => setExpandedRow(expandedRow === idx ? null : idx)}
                                        className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer"
                                    >
                                        <div className="flex items-center gap-6">
                                            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 group-hover:bg-[#C9A24D]/5 group-hover:text-[#C9A24D] transition-colors">
                                                <FileText size={24} />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-3 mb-1">
                                                    <p className="font-bold text-[#0B1C2D] text-lg">{new Date(inv.billingDate).toLocaleDateString()}</p>
                                                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border shadow-sm
                                                        ${inv.paymentStatus?.toLowerCase() === 'paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-amber-50 text-amber-700 border-amber-100'}`}>
                                                        {inv.paymentStatus}
                                                    </span>
                                                </div>
                                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Statement ID: INV-{inv._id.slice(-8).toUpperCase()}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8 justify-between md:justify-end">
                                            <div className="text-right">
                                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Valuation</p>
                                                <p className="text-2xl font-serif font-bold text-[#0B1C2D]">${Number(inv.totalAmount).toLocaleString()}</p>
                                            </div>
                                            <div className={`p-2 rounded-full bg-gray-50 text-gray-300 transition-all ${expandedRow === idx ? 'rotate-180 bg-[#C9A24D]/10 text-[#C9A24D]' : ''}`}>
                                                <ChevronDown size={20} />
                                            </div>
                                        </div>
                                    </div>

                                    {expandedRow === idx && (
                                        <div className="p-8 bg-gray-50/50 border-t border-gray-100 space-y-6 animate-in slide-in-from-top-4 duration-500">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                                <div className="space-y-4">
                                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-2">Analysis Breakdown</p>
                                                    <div className="space-y-3 text-sm">
                                                        <div className="flex justify-between items-center text-gray-600">
                                                            <span className="font-medium">Curated Rate Sub-Total</span>
                                                            <span className="font-bold text-[#0B1C2D]">${Number(inv.subTotal).toLocaleString()}</span>
                                                        </div>
                                                        <div className="flex justify-between items-center text-gray-600">
                                                            <span className="font-medium">Regulatory Fees ({inv.taxRate}%)</span>
                                                            <span className="font-bold text-[#0B1C2D]">${(Number(inv.totalAmount) - Number(inv.subTotal)).toLocaleString()}</span>
                                                        </div>
                                                        <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
                                                            <span className="font-black text-[10px] uppercase tracking-widest">Total Statement Value</span>
                                                            <span className="font-serif font-bold text-xl text-[#0B1C2D]">${Number(inv.totalAmount).toLocaleString()}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col justify-end">
                                                    <button className="flex items-center justify-center gap-3 w-full py-4 bg-white border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-[#C9A24D] hover:text-[#C9A24D] transition-all shadow-sm active:scale-95 group/btn">
                                                        <Download size={16} className="group-hover/btn:-translate-y-0.5 transition-transform" /> Authentic Digital Folio (PDF)
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <div className="p-20 bg-gray-50 rounded-[3rem] text-center border border-dashed border-gray-200 flex flex-col items-center">
                            <FileText size={48} className="text-gray-200 mb-6" />
                            <p className="text-gray-400 font-serif italic text-lg lg:max-w-xs">Your financial history is currently pristine. No statements have been issued yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default GuestBilling;
