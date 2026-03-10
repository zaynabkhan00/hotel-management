import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Hotel } from 'lucide-react';
import Button from '../../components/ui/Button';

import aboutHero from '../../assets/webassets/images/hero.jpg';
import storyImg from '../../assets/webassets/images/room-1.jpg';
import valuesImg from '../../assets/webassets/images/services.jpg';

const About = () => {
    return (
        <div className="page-about bg-white min-h-screen">
            {/* Cinematic Header */}
            <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
                <img src={aboutHero} alt="Heritage" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white px-4">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                            <h2 className="text-[#C9A24D] uppercase tracking-[0.4em] text-sm mb-4 font-medium">Our Heritage</h2>
                            <h1 className="text-5xl md:text-8xl font-serif font-bold mb-6 italic">A Legacy of <br /> Excellence</h1>
                            <div className="w-40 h-0.5 bg-[#C9A24D] mx-auto" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Brand Manifesto */}
            <section className="py-24 bg-white border-b border-gray-100">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center space-y-10">
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-[#C9A24D] font-bold tracking-[0.5em] text-xs uppercase"
                        >
                            The LuxuryStay Philosophy
                        </motion.p>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#0B1C2D] leading-[1.2]">"True luxury is not just what you see, but how you feel – a symphony of silence, service, and sophistication."</h2>
                        <div className="space-y-6 text-gray-500 font-light text-xl leading-relaxed">
                            <p>Founded on the principles of timeless elegance and unparalleled hospitality, LuxuryStay has been a sanctuary for the world's most discerning travelers for over three decades.</p>
                            <p>Our story is one of meticulous detail, from the hand-carved marble in our grand foyers to the personalized scents that linger in our private suites. We believe that hospitality is an art form, and every guest is our most important masterpiece.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Storytelling Sections */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center gap-20">
                        <div className="w-full md:w-1/2">
                            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl relative">
                                <img src={storyImg} alt="Story" className="w-full h-full object-cover" />
                                <div className="absolute -bottom-10 -left-10 w-2/3 h-2/3 border-[10px] border-[#C9A24D]/5 -z-10" />
                            </div>
                        </div>
                        <div className="w-full md:w-1/2 space-y-8">
                            <h3 className="text-sm font-bold text-[#C9A24D] uppercase tracking-[0.4em]">Our Vision</h3>
                            <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#0B1C2D]">Crafting the Future of Hospitality</h2>
                            <p className="text-gray-600 font-light text-xl leading-relaxed italic border-l-4 border-[#C9A24D] pl-8 py-2">
                                We don't just provide accommodation; we create memories that transcend time.
                            </p>
                            <div className="grid grid-cols-2 gap-10 pt-8">
                                <div>
                                    <h4 className="text-3xl font-serif font-bold text-[#C9A24D] mb-2">30+</h4>
                                    <p className="text-xs uppercase tracking-widest text-[#0B1C2D] font-bold">Years of Heritage</p>
                                </div>
                                <div>
                                    <h4 className="text-3xl font-serif font-bold text-[#C9A24D] mb-2">150+</h4>
                                    <p className="text-xs uppercase tracking-widest text-[#0B1C2D] font-bold">Awards Won</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-24 bg-[#f8f5ed]">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-12">
                            <div className="text-left">
                                <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0B1C2D] mb-6">Our Core Pillars</h2>
                                <p className="text-gray-500 font-light text-lg italic">The values that define every interaction at LuxuryStay.</p>
                            </div>

                            <div className="space-y-12">
                                <div className="flex gap-6 group">
                                    <div className="text-4xl font-serif font-bold text-[#C9A24D]/30 group-hover:text-[#C9A24D] transition-colors">01</div>
                                    <div>
                                        <h4 className="text-xl font-bold text-[#0B1C2D] mb-2 uppercase tracking-widest">Uncompromised Quality</h4>
                                        <p className="text-gray-500 font-light text-sm">We source only the finest, from materials to personnel.</p>
                                    </div>
                                </div>
                                <div className="flex gap-6 group text-right flex-row-reverse">
                                    <div className="text-4xl font-serif font-bold text-[#C9A24D]/30 group-hover:text-[#C9A24D] transition-colors">02</div>
                                    <div>
                                        <h4 className="text-xl font-bold text-[#0B1C2D] mb-2 uppercase tracking-widest text-right">Discrete Service</h4>
                                        <p className="text-gray-500 font-light text-sm">Anticipating your needs before you even realize them.</p>
                                    </div>
                                </div>
                                <div className="flex gap-6 group">
                                    <div className="text-4xl font-serif font-bold text-[#C9A24D]/30 group-hover:text-[#C9A24D] transition-colors">03</div>
                                    <div>
                                        <h4 className="text-xl font-bold text-[#0B1C2D] mb-2 uppercase tracking-widest">Global & Local</h4>
                                        <p className="text-gray-500 font-light text-sm">World-class standards met with local soul.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-[4/5] rounded-tl-[100px] rounded-br-[100px] overflow-hidden shadow-2xl">
                                <img src={valuesImg} alt="Values" className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border border-[#C9A24D]/20 -z-10 rotate-12" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Meet the Team/Footer CTA */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#0B1C2D] mb-12">Experience the Legend Yourself</h2>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <Link to="/rooms">
                            <Button className="px-12 py-5 bg-[#0B1C2D] hover:bg-[#C9A24D] hover:text-[#0B1C2D] transition-all font-bold tracking-[0.3em] uppercase text-xs">Explore Curated Rooms</Button>
                        </Link>
                        <Link to="/contact">
                            <Button variant="outline" className="px-12 py-5 border-gray-300 text-gray-500 hover:border-[#0B1C2D] hover:text-[#0B1C2D] transition-all font-bold tracking-[0.3em] uppercase text-xs">Speak with Concierge</Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;