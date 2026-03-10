import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, BedDouble, CalendarCheck, FileText } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import axios from 'axios';

const AdminHome = () => {
    const [TotalUser, setTotalUser] = useState(0);
    const [TotalRoom, setTotalRoom] = useState(0);
    const [TotalInvoices, setTotalInvoices] = useState(0);
    const [TotalBookings, setTotalBookings] = useState(0);

    useEffect(() => {
        axios.get("http://localhost:3000/users/countuser").then((data) => setTotalUser(data.data.data))
            .catch((e) => console.log('error user data' + e));

        axios.get('http://localhost:3000/rooms/countrooms')
            .then((roomdata) => setTotalRoom(roomdata.data.data))
            .catch((e) => console.log('error room data' + e));

        axios.get('http://localhost:3000/invoices/countinvoices')
            .then((invoicedata) => setTotalInvoices(invoicedata.data.data))
            .catch((e) => console.log('error invoice data' + e));

        axios.get('http://localhost:3000/reservations/getall')
            .then((res) => {
                if (res.data && res.data.data) {
                    setTotalBookings(res.data.data.length);
                }
            })
            .catch((e) => console.log('error booking data' + e));
    }, []);

    const stats = [
        { label: 'Total Users', value: TotalUser, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Total Rooms', value: TotalRoom, icon: BedDouble, color: 'text-purple-600', bg: 'bg-purple-50' },
        { label: 'Total Bookings', value: TotalBookings, icon: CalendarCheck, color: 'text-green-600', bg: 'bg-green-50' },
        { label: 'Total Invoices', value: TotalInvoices, icon: FileText, color: 'text-orange-600', bg: 'bg-orange-50' },
    ];

    return (
        <div className="space-y-8 p-4">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <h1 className="text-3xl font-bold text-[#0B1C2D]">Dashboard Overview</h1>
                <p className="text-gray-500 mt-1">Manage your hotel operations efficiently.</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="h-full"
                    >
                        <Card className="border-none shadow-sm hover:shadow-md transition-all h-full bg-white rounded-xl">
                            <CardBody className="flex items-center justify-between p-6 h-full">
                                <div>
                                    <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                                    <h3 className="text-3xl font-bold text-[#0B1C2D]">{stat.value}</h3>
                                </div>
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                            </CardBody>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Recently added feature: Quick Links or Chart can go here later */}
        </div>
    );
};

export default AdminHome;