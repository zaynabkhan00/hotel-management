import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/ui/Button';
import { Send, FileText, Plus, Trash2, CheckCircle, Clock, User, ArrowLeft } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import axios from 'axios';
import { Bounce, toast, ToastContainer } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';

const EditInvoice = () => {
    const [guestName, setName] = useState('');
    const [billingDate, setBilling] = useState('');
    const [dueDate, setDuedate] = useState('');
    const [paymentStatus, setStatus] = useState('Pending');
    const [reservationId, setReservationId] = useState('');
    const [items, setItems] = useState([{ description: '', amount: '' }]);
    const [taxRate, setTaxRate] = useState(18);
    const [subTotal, setSubTotal] = useState(0);
    const [totalAmount, setTotalAmount] = useState(0);

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:3000/invoices/findinvoices/${id}`)
            .then((response) => {
                const res = response.data.data;
                setName(res.guestName);
                if (res.billingDate) setBilling(res.billingDate.split('T')[0]);
                if (res.dueDate) setDuedate(res.dueDate.split('T')[0]);
                setItems(res.items || [{ description: '', amount: '' }]);
                setTaxRate(res.taxRate || 18);
                setStatus(res.paymentStatus || 'Pending');
                setReservationId(res.reservationId || '');
            }).catch((e) => {
                toast.error("Failed to load invoice");
            })
    }, [id]);

    useEffect(() => {
        const sub = items.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
        setSubTotal(sub);
        const tax = (sub * taxRate) / 100;
        setTotalAmount(sub + tax);
    }, [items, taxRate]);

    const handleAddItem = () => setItems([...items, { description: '', amount: '' }]);
    const handleRemoveItem = (index) => setItems(items.filter((_, i) => i !== index));
    const handleItemChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const updateinvoices = async (val) => {
        val.preventDefault();
        try {
            const data = {
                guestName, billingDate, dueDate, subTotal, taxRate, totalAmount, paymentStatus,
                items: items.map(i => ({ ...i, amount: Number(i.amount) })),
                reservationId: reservationId || null
            };
            const response = await axios.put(`http://localhost:3000/invoices/updateinvoices/${id}`, data);

            if (response.status === 200) {
                toast.success('Invoice updated successfully');
                setTimeout(() => navigate('/admin/invoices'), 1000);
            }
        }
        catch (e) {
            toast.error('Failed to update invoice');
        }
    }

    return (
        <div className="p-4 space-y-8 max-w-6xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} />

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">Edit Invoice</h1>
                    <p className="text-gray-500 text-sm">Update billing record for {guestName}</p>
                </div>
                <Button
                    onClick={() => navigate('/admin/invoices')}
                    variant="outline"
                    className="flex items-center gap-2 border-gray-200 text-gray-500"
                >
                    <ArrowLeft size={16} /> Back to Invoices
                </Button>
            </div>

            <form onSubmit={updateinvoices} className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
                <div className="lg:col-span-2 space-y-6">
                    {/* Guest Details */}
                    <Card className="rounded-xl border border-gray-100 shadow-sm bg-white">
                        <CardBody className="p-6 space-y-6">
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Guest Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Guest Name</label>
                                    <input type="text" value={guestName} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-semibold text-[#0B1C2D]" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Reservation ID</label>
                                    <input type="text" value={reservationId} onChange={(e) => setReservationId(e.target.value)} className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-mono text-sm" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Billing Date</label>
                                    <input type="date" value={billingDate} onChange={(e) => setBilling(e.target.value)} className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-semibold text-[#0B1C2D]" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Due Date</label>
                                    <input type="date" value={dueDate} onChange={(e) => setDuedate(e.target.value)} className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-semibold text-[#0B1C2D]" />
                                </div>
                            </div>
                        </CardBody>
                    </Card>

                    {/* Items */}
                    <Card className="rounded-xl border border-gray-100 shadow-sm bg-white">
                        <CardBody className="p-6 space-y-6">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Services & Items</h3>
                                <button type="button" onClick={handleAddItem} className="flex items-center gap-2 text-xs font-bold text-blue-600">
                                    <Plus size={14} /> Add Item
                                </button>
                            </div>
                            <div className="space-y-4">
                                {items.map((item, index) => (
                                    <div key={index} className="flex gap-4 items-center">
                                        <input type="text" placeholder="Description" value={item.description} onChange={(e) => handleItemChange(index, 'description', e.target.value)} className="flex-1 px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-medium" />
                                        <input type="number" placeholder="Amount" value={item.amount} onChange={(e) => handleItemChange(index, 'amount', e.target.value)} className="w-32 px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-bold text-[#0B1C2D]" />
                                        {items.length > 1 && (
                                            <button type="button" onClick={() => handleRemoveItem(index)} className="p-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                                <Trash2 size={18} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </CardBody>
                    </Card>
                </div>

                {/* Summary */}
                <div className="space-y-6 text-left">
                    <Card className="rounded-xl bg-[#0B1C2D] text-white border-none shadow-lg sticky top-8">
                        <CardBody className="p-8 space-y-8">
                            <h3 className="text-xs font-bold text-[#C9A24D] uppercase tracking-wider">Summary</h3>

                            <div className="space-y-4">
                                <div className="flex justify-between font-bold text-sm">
                                    <span className="text-gray-400 uppercase text-[10px]">Sub-Total</span>
                                    <span>${subTotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between font-bold text-sm items-center">
                                    <div className="flex items-center gap-2">
                                        <span className="text-gray-400 uppercase text-[10px]">Tax (%)</span>
                                        <input type="number" value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value))} className="w-12 bg-white/10 text-white rounded px-2 py-1 text-center text-xs" />
                                    </div>
                                    <span className="text-[#C9A24D]">+${((subTotal * taxRate) / 100).toLocaleString()}</span>
                                </div>
                                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                                    <span className="text-xs font-bold uppercase">Total Due</span>
                                    <h4 className="text-3xl font-bold text-[#C9A24D]">${totalAmount.toLocaleString()}</h4>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Status</label>
                                <div className="space-y-2">
                                    {['Paid', 'Pending', 'Unpaid'].map((s) => (
                                        <label key={s} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${paymentStatus === s ? 'bg-[#C9A24D]/20 border-[#C9A24D] text-[#C9A24D]' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}>
                                            <input type="radio" name="status" className="sr-only" value={s} checked={paymentStatus === s} onChange={(e) => setStatus(e.target.value)} />
                                            {s === 'Paid' ? <CheckCircle size={16} /> : <Clock size={16} />}
                                            <span className="text-xs font-bold uppercase">{s}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <Button type='submit' className="w-full py-4 rounded-lg bg-[#C9A24D] text-[#0B1C2D] font-bold uppercase tracking-wider shadow-lg hover:scale-[1.02] transition-all">
                                Update Invoice
                            </Button>
                        </CardBody>
                    </Card>
                </div>
            </form>
        </div>
    );
};

export default EditInvoice;