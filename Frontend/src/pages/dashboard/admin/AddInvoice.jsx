import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/ui/Button';
import { Send, FileText, Plus, Trash2, CheckCircle, Clock } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import axios from 'axios';
import { Bounce, toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const AddInvoice = () => {
    const [guestName, setName] = useState('');
    const [billingDate, setBilling] = useState('');
    const [dueDate, setDuedate] = useState('');
    const [paymentStatus, setStatus] = useState('Unpaid');
    const [reservationId, setReservationId] = useState('');
    const [items, setItems] = useState([{ description: '', amount: '' }]);
    const [taxRate, setTaxRate] = useState(18);
    const [subTotal, setSubTotal] = useState(0);
    const [totalAmount, setTotalAmount] = useState(0);
    const [guests, setGuests] = useState([]);
    const [guestId, setGuestId] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchGuests = async () => {
            try {
                const res = await axios.get("http://localhost:3000/users/getusers");
                if (res.data?.data) {
                    setGuests(res.data.data.filter(u => u.role === 'Guest' || u.role === 'User'));
                }
            } catch (e) {
                console.error("Error fetching guests:", e);
            }
        };
        fetchGuests();
    }, []);

    useEffect(() => {
        const sub = items.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
        setSubTotal(sub);
        const tax = (sub * taxRate) / 100;
        setTotalAmount(sub + tax);
    }, [items, taxRate]);

    const handleAddItem = () => {
        setItems([...items, { description: '', amount: '' }]);
    };

    const handleRemoveItem = (index) => {
        const newItems = items.filter((_, i) => i !== index);
        setItems(newItems);
    };

    const handleItemChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const handlerinvoices = async (val) => {
        val.preventDefault();

        if (!guestId || !billingDate || !dueDate || items.some(i => !i.description || !i.amount || Number(i.amount) <= 0)) {
            toast.error("Please select a guest and fill in all required fields matching the valid amount.");
            return;
        }

        if (reservationId && !/^[0-9a-fA-F]{24}$/.test(reservationId)) {
            toast.error("Invalid Reservation ID format. It must be a 24-character ID.");
            return;
        }

        const data = {
            guestName,
            guestId,
            billingDate,
            dueDate,
            subTotal,
            taxRate,
            totalAmount,
            paymentStatus,
            reservationId: reservationId || null,
            items: items.map(i => ({ ...i, amount: Number(i.amount) }))
        };

        try {
            const apidata = "http://localhost:3000/invoices/add-invoices";
            const response = await axios.post(apidata, data);

            if (response.status === 200 || response.status === 201) {
                toast.success('Invoice created successfully');
                setTimeout(() => navigate('/admin/invoices'), 1000);
            }
        }
        catch (e) {
            const errorMsg = e.response?.data?.error || e.response?.data?.message || e.message;
            toast.error('Error: ' + errorMsg);
        }
    }

    return (
        <div className="p-4 space-y-8 max-w-6xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} />

            <div>
                <h1 className="text-3xl font-bold text-[#0B1C2D]">Create Invoice</h1>
                <p className="text-gray-500 text-sm">Generate a new billing record for a guest stay or service.</p>
            </div>

            <form onSubmit={handlerinvoices} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    {/* Guest Information */}
                    <Card className="rounded-xl border border-gray-100 shadow-sm bg-white">
                        <CardBody className="p-6 space-y-6">
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Guest Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Select Guest</label>
                                    <select
                                        value={guestId}
                                        onChange={(e) => {
                                            const g = guests.find(g => g._id === e.target.value);
                                            setGuestId(e.target.value);
                                            if (g) setName(g.name);
                                        }}
                                        className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-semibold"
                                    >
                                        <option value="">Select a Guest</option>
                                        {guests.map(g => (
                                            <option key={g._id} value={g._id}>{g.name} ({g.email})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Reservation ID (Optional)</label>
                                    <input type="text" value={reservationId} onChange={(e) => setReservationId(e.target.value)} placeholder="e.g. #BK-12345" className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-mono text-sm" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Billing Date</label>
                                    <input type="date" value={billingDate} onChange={(e) => setBilling(e.target.value)} className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-semibold" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Due Date</label>
                                    <input type="date" value={dueDate} onChange={(e) => setDuedate(e.target.value)} className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-semibold" />
                                </div>
                            </div>
                        </CardBody>
                    </Card>

                    {/* Invoice Items */}
                    <Card className="rounded-xl border border-gray-100 shadow-sm bg-white">
                        <CardBody className="p-6 space-y-6">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Services & Items</h3>
                                <button type="button" onClick={handleAddItem} className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700">
                                    <Plus size={14} /> Add Item
                                </button>
                            </div>

                            <div className="space-y-4">
                                {items.map((item, index) => (
                                    <div key={index} className="flex gap-4 items-start">
                                        <div className="flex-1">
                                            <input type="text" placeholder="Description (e.g. Room Charges, Dining)" value={item.description} onChange={(e) => handleItemChange(index, 'description', e.target.value)} className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-medium" />
                                        </div>
                                        <div className="w-32">
                                            <input type="number" placeholder="Amount" value={item.amount} onChange={(e) => handleItemChange(index, 'amount', e.target.value)} className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-bold text-[#0B1C2D]" />
                                        </div>
                                        {items.length > 1 && (
                                            <button type="button" onClick={() => handleRemoveItem(index)} className="p-3 text-red-500 hover:bg-red-50 rounded-lg">
                                                <Trash2 size={18} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </CardBody>
                    </Card>
                </div>

                <div className="space-y-6">
                    {/* Summary Card */}
                    <Card className="rounded-xl bg-[#0B1C2D] text-white border-none shadow-lg sticky top-8">
                        <CardBody className="p-8 space-y-8">
                            <h3 className="text-xs font-bold text-[#C9A24D] uppercase tracking-wider">Summary</h3>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-400 text-xs font-bold uppercase">Sub-Total</span>
                                    <span className="font-bold">${subTotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-2">
                                        <span className="text-gray-400 text-xs font-bold uppercase">Tax (%)</span>
                                        <input type="number" value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value))} className="w-12 bg-white/10 text-white rounded px-2 py-1 text-center outline-none border border-white/20 text-xs font-bold" />
                                    </div>
                                    <span className="font-bold text-[#C9A24D]">+${((subTotal * taxRate) / 100).toLocaleString()}</span>
                                </div>
                                <div className="pt-4 border-t border-white/10">
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs font-bold uppercase">Total Due</span>
                                        <h4 className="text-3xl font-bold text-[#C9A24D]">${totalAmount.toLocaleString()}</h4>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Payment Status</label>
                                <div className="space-y-2">
                                    {['Paid', 'Pending', 'Unpaid'].map((status) => (
                                        <label key={status} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${paymentStatus === status ? 'bg-[#C9A24D]/20 border-[#C9A24D] text-[#C9A24D]' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}>
                                            <input type="radio" name="status" className="sr-only" value={status} checked={paymentStatus === status} onChange={(e) => setStatus(e.target.value)} />
                                            {status === 'Paid' ? <CheckCircle size={16} /> : <Clock size={16} />}
                                            <span className="text-xs font-bold uppercase">{status}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <Button type='submit' className="w-full py-4 rounded-lg bg-[#C9A24D] text-[#0B1C2D] font-bold uppercase tracking-wider shadow-lg hover:scale-[1.02] transition-all">
                                Create Invoice
                            </Button>
                        </CardBody>
                    </Card>
                </div>
            </form>
        </div>
    );
};

export default AddInvoice;