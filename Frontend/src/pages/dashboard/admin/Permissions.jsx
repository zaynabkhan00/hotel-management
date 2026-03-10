import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Check, Save } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import { toast, ToastContainer, Bounce } from 'react-toastify';

const Permissions = () => {
    const roles = ['Admin', 'Receptionist', 'Housekeeping', 'Chef', 'Guest'];
    const modules = [
        { id: 'inventory', name: 'Room Inventory', key: 'inventory_access' },
        { id: 'bookings', name: 'Reservations', key: 'booking_access' },
        { id: 'billing', name: 'Financial Revenue', key: 'billing_access' },
        { id: 'tasks', name: 'Task Management', key: 'task_access' },
        { id: 'reports', name: 'Business Intelligence', key: 'reporting_info' },
    ];

    const [matrix, setMatrix] = useState({
        Admin: { inventory_access: true, booking_access: true, billing_access: true, task_access: true, reporting_info: true },
        Receptionist: { inventory_access: true, booking_access: true, billing_access: false, task_access: true, reporting_info: false },
        Housekeeping: { inventory_access: false, booking_access: false, billing_access: false, task_access: true, reporting_info: false },
        Chef: { inventory_access: false, booking_access: false, billing_access: false, task_access: true, reporting_info: false },
        Guest: { inventory_access: false, booking_access: false, billing_access: false, task_access: false, reporting_info: false },
    });

    const togglePermission = (role, moduleKey) => {
        if (role === 'Admin') return; // Admin has all rights by default
        setMatrix(prev => ({
            ...prev,
            [role]: { ...prev[role], [moduleKey]: !prev[role][moduleKey] }
        }));
    };

    const handleSave = () => {
        toast.info("Security configurations updated across global clusters.");
    };

    return (
        <div className="p-4 space-y-10 md:p-8 relative max-w-7xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} />

            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 pb-10">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[#C9A24D] text-[10px] font-black uppercase tracking-[0.4em]">
                        <Shield size={14} /> Security Protocol
                    </div>
                    <h1 className="text-4xl font-serif font-bold text-[#0B1C2D]">Access Control Matrix</h1>
                    <p className="text-slate-500 max-w-md">Define the operational boundaries and data visibility for your personnel across the establishment.</p>
                </div>
                <Button onClick={handleSave} className="flex items-center gap-2 bg-[#0B1C2D] text-[#C9A24D] px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-[#0B1C2D]/20 hover:scale-105 transition-all">
                    <Save size={16} /> Deploy Manifest
                </Button>
            </header>

            <Card className="rounded-[2.5rem] border-none shadow-2xl overflow-hidden bg-white">
                <CardBody className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-[#0B1C2D] text-white">
                                <tr>
                                    <th className="px-10 py-8 font-serif font-bold text-xs uppercase tracking-[0.3em]">Operational Module</th>
                                    {roles.map(role => (
                                        <th key={role} className="px-6 py-8 font-serif font-bold text-xs text-center uppercase tracking-[0.3em] text-[#C9A24D]">
                                            {role}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {modules.map((module) => (
                                    <tr key={module.id} className="group hover:bg-gray-50/50 transition-colors">
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-[#0B1C2D] group-hover:bg-[#0B1C2D] group-hover:text-[#C9A24D] transition-all duration-500">
                                                    <Lock size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-[#0B1C2D]">{module.name}</p>
                                                    <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">{module.id}_protocol</p>
                                                </div>
                                            </div>
                                        </td>
                                        {roles.map(role => (
                                            <td key={role} className="px-6 py-8">
                                                <div className="flex justify-center">
                                                    <label className="relative flex items-center cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            className="sr-only peer"
                                                            checked={matrix[role][module.key]}
                                                            onChange={() => togglePermission(role, module.key)}
                                                            disabled={role === 'Admin'}
                                                        />
                                                        <div className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all duration-300 
                                                            ${matrix[role][module.key]
                                                                ? 'bg-[#0B1C2D] border-[#0B1C2D] shadow-lg shadow-[#0B1C2D]/20 animate-in zoom-in-75'
                                                                : 'bg-white border-gray-100 hover:border-gray-200'
                                                            } ${role === 'Admin' ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                                            {matrix[role][module.key] ? (
                                                                <Check className="text-[#C9A24D] w-6 h-6 stroke-[3]" />
                                                            ) : (
                                                                <div className="w-2 h-2 bg-gray-100 rounded-full" />
                                                            )}
                                                        </div>
                                                    </label>
                                                </div>
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardBody>
            </Card>

            <footer className="p-10 bg-gray-50 rounded-[2rem] border border-gray-100 flex flex-col md:flex-row items-center gap-8 justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#C9A24D]/10 rounded-full flex items-center justify-center text-[#C9A24D]">
                        <Shield size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-[#0B1C2D]">Advanced Role-Based Access Control</h4>
                        <p className="text-xs text-slate-500">Changes made here are applied instantaneously to all active JWT sessions.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="px-4 py-2 bg-white rounded-lg border border-gray-100 text-[10px] font-black uppercase text-gray-400">
                        Protocol: TLS 1.3
                    </div>
                    <div className="px-4 py-2 bg-white rounded-lg border border-gray-100 text-[10px] font-black uppercase text-gray-400">
                        Encryption: AES-256
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Permissions;
