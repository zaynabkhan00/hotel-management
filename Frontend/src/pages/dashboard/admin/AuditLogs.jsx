import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Search, ShieldCheck, Database, Calendar, User, Info, Clock } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import axios from 'axios';

const AuditLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const response = await axios.get("http://localhost:3000/security/audit-logs", {
                    headers: { Authorization: `Bearer ${localStorage.getItem("token") || sessionStorage.getItem("token")}` }
                });
                setLogs(response.data.data);
            } catch (e) {
                console.error("Security ledger access failure:", e);
            } finally {
                setLoading(false);
            }
        };
        fetchLogs();
    }, []);

    const filteredLogs = logs.filter(log =>
        log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.endpoint.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getActionColor = (action) => {
        if (action.includes('POST')) return 'bg-emerald-50 text-emerald-600 border-emerald-100';
        if (action.includes('PUT')) return 'bg-amber-50 text-amber-600 border-amber-100';
        if (action.includes('DELETE')) return 'bg-rose-50 text-rose-600 border-rose-100';
        return 'bg-blue-50 text-blue-600 border-blue-100';
    };

    if (loading) return (
        <div className="p-20 text-center space-y-4">
            <div className="w-12 h-12 border-2 border-[#C9A24D] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest italic tracking-[0.4em]">decrypting security manifest...</p>
        </div>
    );

    return (
        <div className="p-4 md:p-8 space-y-10 max-w-7xl mx-auto">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 pb-10">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-rose-600 text-[10px] font-black uppercase tracking-[0.4em]">
                        <ShieldAlert size={14} /> Security Matrix
                    </div>
                    <h1 className="text-4xl font-serif font-bold text-[#0B1C2D]">Establishment Ledger</h1>
                    <p className="text-slate-500 max-w-md">Absolute transparency of every administrative protocol transmitted through the sanctuary core.</p>
                </div>

                <div className="relative w-full md:w-80 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#C9A24D] transition-colors" size={18} />
                    <input
                        type="text"
                        placeholder="Search security records..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-[#C9A24D]/5 focus:border-[#C9A24D] transition-all font-medium text-sm text-[#0B1C2D]"
                    />
                </div>
            </header>

            <Card className="rounded-[2.5rem] border-none shadow-2xl overflow-hidden bg-white">
                <CardBody className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border-collapse">
                            <thead>
                                <tr className="bg-[#0B1C2D] text-white">
                                    <th className="px-8 py-6 font-serif font-bold text-[10px] uppercase tracking-[0.3em]">Personnel</th>
                                    <th className="px-8 py-6 font-serif font-bold text-[10px] uppercase tracking-[0.3em]">Protocol Action</th>
                                    <th className="px-8 py-6 font-serif font-bold text-[10px] uppercase tracking-[0.3em]">Target Endpoint</th>
                                    <th className="px-8 py-6 font-serif font-bold text-[10px] uppercase tracking-[0.3em]">Temporal Stamp</th>
                                    <th className="px-8 py-6 font-serif font-bold text-[10px] uppercase tracking-[0.3em] text-right">Verification</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filteredLogs.length > 0 ? (
                                    filteredLogs.map((log, i) => (
                                        <motion.tr
                                            key={log._id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            className="hover:bg-gray-50/50 transition-colors group"
                                        >
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-[#0B1C2D]/5 flex items-center justify-center text-[#0B1C2D]">
                                                        <User size={18} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-[#0B1C2D] tracking-tight">{log.userName}</p>
                                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{log.userRole}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border ${getActionColor(log.action)}`}>
                                                    {log.action}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-2 text-gray-500 font-mono text-[11px] bg-gray-50 px-3 py-1.5 rounded-lg w-fit">
                                                    <Database size={12} className="text-gray-300" /> {log.endpoint}
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 text-[#0B1C2D] font-bold text-xs">
                                                        <Calendar size={12} className="text-[#C9A24D]" /> {new Date(log.timestamp).toLocaleDateString()}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-gray-400 font-medium text-[10px]">
                                                        <Clock size={12} /> {new Date(log.timestamp).toLocaleTimeString()}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                                                    <ShieldCheck size={14} /> Immutable
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="px-8 py-20 text-center h-64">
                                            <div className="space-y-4">
                                                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-200">
                                                    <Info size={32} />
                                                </div>
                                                <p className="font-serif italic text-gray-400 text-xl">Operational history is vacant of matching records.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
};

export default AuditLogs;
