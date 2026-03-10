import React from 'react';
import { Link } from 'react-router-dom';
import { Hotel, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#0B1C2D] text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Hotel className="w-8 h-8 text-[#C9A24D]" />
                            <span className="text-xl font-serif font-bold">LuxuryStay</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Experience the pinnacle of luxury hospitality. Our hotels are designed to provide an unforgettable stay with world-class amenities.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-[#C9A24D] transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-[#C9A24D] transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-[#C9A24D] transition-colors"><Twitter className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-serif font-semibold mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="text-gray-400 hover:text-[#C9A24D] text-sm transition-colors">About Us</Link></li>
                            <li><Link to="/rooms" className="text-gray-400 hover:text-[#C9A24D] text-sm transition-colors">Rooms & Suites</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-[#C9A24D] text-sm transition-colors">Our Services</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-[#C9A24D] text-sm transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-serif font-semibold mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <MapPin className="w-5 h-5 text-[#C9A24D] shrink-0" />
                                <span>123 Luxury Avenue, Paradise City, PC 56789</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400 text-sm">
                                <Phone className="w-5 h-5 text-[#C9A24D]" />
                                <span>+1 (234) 567-8900</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400 text-sm">
                                <Mail className="w-5 h-5 text-[#C9A24D]" />
                                <span>info@luxurystay.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-serif font-semibold mb-6">Newsletter</h3>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to receive special offers and news.</p>
                        <form className="space-y-3">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full bg-[#162a3d] border border-gray-700 rounded-sm px-4 py-2 text-sm focus:outline-none focus:border-[#C9A24D] text-white placeholder-gray-500"
                            />
                            <button className="w-full bg-[#C9A24D] hover:bg-[#a1813d] text-white py-2 rounded-sm text-sm font-medium transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-xs">
                        © {new Date().getFullYear()} LuxuryStay Hospitality. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link to="/privacy" className="text-gray-500 hover:text-white text-xs transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="text-gray-500 hover:text-white text-xs transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
