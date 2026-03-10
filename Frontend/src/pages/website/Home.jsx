import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Wifi, Coffee, Car, Utensils } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card, { CardBody, CardFooter } from '../../components/ui/Card';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import heroImg from '../../assets/webassets/images/hero.jpg';
import room1Img from '../../assets/webassets/images/room-1.jpg';
import room2Img from '../../assets/webassets/images/room-2.jpg';
import room3Img from '../../assets/webassets/images/room-3.jpg';
import servicesImg from '../../assets/webassets/images/services.jpg';

import GuestCounter from '../../components/ui/GuestCounter';
import DatePicker from '../../components/ui/DatePicker'; // We need this, but for now standard date input with styling
// Ideally we import the new DatePicker component if created, or style standard input. 
// The plan listed DatePicker.jsx but I haven't created it yet. I will create it after Home or use standard for now styled better. 
// Let's stick to standard input styled luxuriously for now to keep momentum, or create DatePicker concurrently.
// I'll use standard inputs for now to avoid dependency error, but style them well.

const HeroSection = () => {
    return (
        <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0 bg-black">
                <img
                    src="/src/assets/webassets/images/hero.jpg"
                    alt="Luxury Stay"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col items-center justify-center text-center">
                    <div>
                        <h2 className="text-sm md:text-lg font-medium mb-6 tracking-[0.4em] uppercase text-[#C9A24D] drop-shadow-lg">
                            An Oasis of Sophistication
                        </h2>
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold mb-8 leading-tight drop-shadow-2xl">
                            Luxury <span className="italic font-light">Redefined</span>
                        </h1>
                        <p className="max-w-xl mx-auto text-lg md:text-xl text-gray-200 mb-10 font-light tracking-wide uppercase">
                            Experience the pinnacle of hospitality
                        </p>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">Discover</span>
                <div className="w-px h-12 bg-gradient-to-b from-[#C9A24D] to-transparent" />
            </motion.div>
        </section>
    );
};

const BookingStrip = () => {
    const navigate = useNavigate();
    const [bookingData, setBookingData] = React.useState({
        checkIn: '',
        checkOut: '',
        guests: 2
    });

    const handleSearch = () => {
        const params = new URLSearchParams({
            checkin: bookingData.checkIn,
            checkout: bookingData.checkOut,
            guests: bookingData.guests.toString()
        });
        navigate(`/book?${params.toString()}`);
    };

    return (
        <section className="relative z-20 -mt-12 container mx-auto px-4">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-white p-6 md:p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex flex-col md:flex-row gap-6 items-end border border-gray-100"
            >
                <div className="flex-1 w-full text-left">
                    <DatePicker
                        label="Arriving At"
                        value={bookingData.checkIn}
                        onChange={(e) => setBookingData({ ...bookingData, checkIn: e.target.value })}
                    />
                </div>
                <div className="flex-1 w-full text-left">
                    <DatePicker
                        label="Departing At"
                        value={bookingData.checkOut}
                        onChange={(e) => setBookingData({ ...bookingData, checkOut: e.target.value })}
                    />
                </div>
                <div className="flex-1 w-full text-left">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-3">Guests Selection</label>
                    <GuestCounter
                        initialValue={bookingData.guests}
                        onChange={(val) => setBookingData({ ...bookingData, guests: val })}
                    />
                </div>
                <div className="w-full md:w-auto">
                    <Button
                        size="lg"
                        onClick={handleSearch}
                        className="w-full md:w-auto h-[56px] px-10 bg-[#0B1C2D] hover:bg-[#C9A24D] hover:text-[#0B1C2D] transition-all duration-300 font-bold uppercase tracking-widest text-xs"
                    >
                        Check Availability
                    </Button>
                </div>
            </motion.div>
        </section>
    );
};

const RoomsSection = () => {
    const rooms = [
        {
            _id: '6796245f444c519280d5b7a1',
            roomType: 'Deluxe Ocean View',
            roomPrice: 350,
            roomImage: room1Img,
            amenities: ['King Bed', 'Ocean View', '50m²'],
        },
        {
            _id: '6796245f444c519280d5b7a2',
            roomType: 'Executive Suite',
            roomPrice: 550,
            roomImage: room2Img,
            amenities: ['Suite', 'City View', '85m²'],
        },
        {
            _id: '6796245f444c519280d5b7a3',
            roomType: 'Presidential Penthouse',
            roomPrice: 1200,
            roomImage: room3Img,
            amenities: ['Penthouse', 'Panoramic', '150m²'],
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4 }
        }
    };

    return (
        <section className="py-20 bg-gray-50 overflow-hidden">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0B1C2D] mb-4">Acclaimed Accommodation</h2>
                    <div className="w-24 h-1 bg-[#C9A24D] mx-auto rounded-full" />
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Choose from our range of exquisite rooms and suites, each designed to provide the ultimate in comfort and style.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {rooms.map((room) => (
                        <motion.div key={room._id} variants={itemVariants}>
                            <Card hover className="group cursor-pointer">
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={room.roomImage}
                                        alt={room.roomType}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-sm text-sm font-semibold text-[#0B1C2D]">
                                        ${room.roomPrice} <span className="text-xs font-normal text-gray-500">/ night</span>
                                    </div>
                                </div>
                                <CardBody>
                                    <h3 className="text-xl font-serif font-semibold text-[#0B1C2D] mb-2">{room.roomType}</h3>
                                    <div className="flex gap-4 text-sm text-gray-500 mb-4 overflow-hidden">
                                        {room.amenities?.slice(0, 3).map((feature, idx) => (
                                            <span key={idx} className="flex items-center gap-1 whitespace-nowrap">
                                                • {feature}
                                            </span>
                                        ))}
                                    </div>
                                </CardBody>
                                <CardFooter className="bg-transparent border-t-0 pt-0 pb-6 flex justify-between items-center gap-4">
                                    <Link to={`/rooms/${room._id}`} className="text-gray-400 text-[10px] uppercase font-bold tracking-widest hover:text-[#0B1C2D] transition-all">
                                        View Details
                                    </Link>
                                    <Link to={`/book?room=${room._id}`} className="flex-1">
                                        <Button className="w-full py-3 bg-[#0B1C2D] text-[10px] font-bold uppercase tracking-widest">
                                            Book Now
                                        </Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

const ServicesSection = () => {
    const services = [
        { icon: Utensils, title: 'Fine Dining', desc: 'Savor exquisite culinary delights prepared by world-class chefs.' },
        { icon: Wifi, title: 'High-Speed WiFi', desc: 'Stay connected with complimentary high-speed internet access.' },
        { icon: Coffee, title: 'Luxury Spa', desc: 'Rejuvenate your senses with our premium spa treatments.' },
        { icon: Car, title: 'Chauffeured Service', desc: 'Travel in style with our private limousine service.' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: 20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.4 }
        }
    };

    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] rounded-lg overflow-hidden relative z-10">
                            <img
                                src={servicesImg}
                                alt="Hotel Services"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 border-[10px] border-[#C9A24D]/10 -z-0 hidden md:block" />
                    </motion.div>

                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                            className="text-3xl md:text-4xl font-serif font-bold text-[#0B1C2D] mb-6"
                        >
                            World-Class Amenities <br />
                            <span className="text-[#C9A24D]">At Your Fingertips</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="text-gray-600 mb-10 leading-relaxed"
                        >
                            We go above and beyond to ensure your stay is nothing short of perfection.
                            From personalized concierge services to exclusive amenities, every detail
                            is curated for your comfort.
                        </motion.p>

                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-8"
                        >
                            {services.map((service, idx) => (
                                <motion.div key={idx} variants={itemVariants} className="flex gap-4">
                                    <div className="shrink-0 w-12 h-12 rounded-full bg-[#f8f5ed] flex items-center justify-center text-[#C9A24D]">
                                        <service.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-[#0B1C2D] mb-2">{service.title}</h4>
                                        <p className="text-sm text-gray-500 leading-relaxed">{service.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="mt-10"
                        >
                            <Link to="/services">
                                <Button variant="secondary">Discover All Services</Button>
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const TestimonialsSection = () => (
    <section className="py-20 bg-[#0B1C2D] text-white overflow-hidden">
        <div className="container mx-auto px-4 text-center">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-4xl font-serif font-bold mb-16"
            >
                Guest Reviews
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.05 }}
                        className="bg-[#162a3d] p-8 rounded-lg relative"
                    >
                        <div className="flex gap-1 justify-center mb-6 text-[#C9A24D]">
                            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                        </div>
                        <p className="text-gray-300 italic mb-6 leading-relaxed">
                            "An absolutely unforgettable experience. The attention to detail and personalized service
                            exceeded all our expectations. We will definitely be back!"
                        </p>
                        <div className="flex items-center justify-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gray-500 overflow-hidden">
                                <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" />
                            </div>
                            <div className="text-left">
                                <p className="font-serif font-semibold text-sm">Sarah Johnson</p>
                                <p className="text-xs text-gray-400">London, UK</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

const Home = () => {
    return (
        <div className="page-home bg-white">
            <HeroSection />
            <BookingStrip />
            <RoomsSection />
            <ServicesSection />
            <TestimonialsSection />
        </div>
    );
};

export default Home;
