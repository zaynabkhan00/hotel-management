import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, User, TrendingUp, CreditCard, DollarSign, Edit, Trash2, Plus } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import axios from 'axios';

const Invoices = () => {
    const navigate = useNavigate();
    const [Invoicedata, setInvoicedata] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchInvoices = () => {
        setLoading(true);
        axios.get("http://localhost:3000/invoices/getinvoices")
            .then((invoice) => {
                setInvoicedata(invoice.data.data || []);
                setLoading(false);
            })
            .catch((e) => {
                console.log('Error fetching invoices:', e);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchInvoices();
    }, []);

    const handlerdelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this invoice?')) {
            try {
                await axios.delete(`http://localhost:3000/invoices/deleteinvoices/${id}`);
                setInvoicedata(Invoicedata.filter((inv) => inv._id !== id));
            } catch (e) {
                console.log('Error deleting invoice:', e);
            }
        }
    };

    const getStatusStyles = (status) => {
        const s = status?.toLowerCase();
        switch (s) {
            case 'settled':
            case 'paid':
                return 'bg-green-100 text-green-700 border-green-200';
            case 'unpaid':
            case 'overdue':
                return 'bg-red-100 text-red-700 border-red-200';
            case 'pending':
                return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            default:
                return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    const stats = {
        totalRevenue: Invoicedata.reduce((acc, curr) => acc + (Number(curr.totalAmount) || 0), 0),
        paidCount: Invoicedata.filter(inv => inv.paymentStatus?.toLowerCase() === 'paid' || inv.paymentStatus?.toLowerCase() === 'settled').length,
        unpaidCount: Invoicedata.filter(inv => inv.paymentStatus?.toLowerCase() === 'unpaid').length,
        totalInvoices: Invoicedata.length
    };

    return (
        <div className="p-4 space-y-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">Billing & Invoices</h1>
                    <p className="text-gray-500 text-sm">Manage hotel revenue and guest billing records.</p>
                </div>
                <Button onClick={() => navigate('/admin/add-invoices')} className="flex items-center gap-2 bg-[#0B1C2D] text-white px-6 py-3 rounded-lg hover:bg-[#162a3d] transition-all font-semibold">
                    <Plus className="w-5 h-5" /> Create New Invoice
                </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Total Revenue', val: `$${stats.totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'Paid Invoices', val: stats.paidCount, icon: CreditCard, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Unpaid Invoices', val: stats.unpaidCount, icon: FileText, color: 'text-red-600', bg: 'bg-red-50' },
                    { label: 'Total Generated', val: stats.totalInvoices, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
                ].map((stat, i) => (
                    <Card key={i} className="border border-gray-100 shadow-sm bg-white">
                        <CardBody className="p-4 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
                                <h3 className="text-2xl font-bold text-[#0B1C2D]">{stat.val}</h3>
                            </div>
                            <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                                <stat.icon size={20} />
                            </div>
                        </CardBody>
                    </Card>
                ))}
            </div>

            {/* Invoice List Table */}
            <Card className="rounded-xl border border-gray-100 shadow-sm overflow-hidden bg-white">
                <CardBody className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Invoice ID</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Guest</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Amount</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Date</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-center">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="py-10 text-center text-gray-400">Loading invoices...</td>
                                    </tr>
                                ) : Invoicedata.length > 0 ? (
                                    Invoicedata.map((inv) => (
                                        <tr key={inv._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-mono text-sm font-bold text-blue-600">
                                                #{inv._id.slice(-6).toUpperCase()}
                                            </td>
                                            <td className="px-6 py-4 font-bold text-[#0B1C2D]">{inv.guestName}</td>
                                            <td className="px-6 py-4 font-bold text-[#0B1C2D]">${inv.totalAmount?.toLocaleString()}</td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {new Date(inv.billingDate).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1 text-[10px] font-bold uppercase rounded-full border ${getStatusStyles(inv.paymentStatus)}`}>
                                                    {inv.paymentStatus}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-center gap-2">
                                                    <button onClick={() => navigate(`/admin/edit-invoice/${inv._id}`)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                                                        <Edit size={18} />
                                                    </button>
                                                    <button onClick={() => handlerdelete(inv._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="py-10 text-center text-gray-400">No invoices found.</td>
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

export default Invoices;