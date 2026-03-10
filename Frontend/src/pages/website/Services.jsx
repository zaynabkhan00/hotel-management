import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Music, Coffee, Dumbbell, Sparkles, Wifi } from 'lucide-react';
import Button from '../../components/ui/Button';
import serviceHero from '../../assets/webassets/images/services.jpg';

const Services = () => {
    const categories = [
        {
            title: 'Wellness & Vitality',
            services: [
                { icon: Coffee, name: 'Luxury Spa', desc: 'Holistic treatments for body and soul.' },
                { icon: Dumbbell, name: 'State-of-the-Art Fitness', desc: 'The latest Technogym equipment.' },
                { icon: Sparkles, name: 'Rejuvenation Pool', desc: 'Temperature-controlled infinity relaxation.' }
            ]
        },
        {
            title: 'Business & Occasions',
            services: [
                { icon: Briefcase, name: 'Executive Lounges', desc: 'Quiet spaces for critical thinking.' },
                { icon: Wifi, name: 'Fiber Connectivity', desc: 'Uninterrupted high-speed access.' },
                { icon: Music, name: 'Event Orchestration', desc: 'Bespoke planning for grand celebrations.' }
            ]
        }
    ];

    const luxuryServices = [
        {
            title: "Gastronomic Excellence",
            subtitle: "MICHELIN INSPIRED DINING",
            image: serviceHero,
            desc: "Embark on a culinary journey where every plate is a masterpiece. Our world-renowned chefs curate seasonal menus using the finest local and international ingredients, served in an atmosphere of unparalleled elegance.",
            features: ["Private Chef Tables", "Rare Wine Cellar", "24/7 In-Room Fine Dining"]
        },
        {
            title: "Holistic Sanctuary",
            subtitle: "SPA & WELLNESS",
            image: serviceHero,
            desc: "Escape to a realm of absolute tranquility. Our bespoke spa treatments combine ancient wisdom with modern techniques to restore balance and harmony to your being.",
            features: ["Custom Skin Rituals", "Hammam & Sauna", "Meditation Pavilions"],
            reverse: true
        }
    ];

    return (
        <div className="page-services bg-white min-h-screen">
            <section className="relative h-[60vh] overflow-hidden">
                <img src={serviceHero} alt="Luxury Services" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white px-4">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                            <h2 className="text-[#C9A24D] uppercase tracking-[0.4em] text-sm mb-4 font-medium">Exceptional Amenities</h2>
                            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 italic">The Art of Service</h1>
                            <div className="w-32 h-0.5 bg-[#C9A24D] mx-auto" />
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center max-w-3xl">
                    <h2 className="text-[#0B1C2D] font-serif text-3xl md:text-5xl mb-8 leading-tight">Every detail meticulously curated for your comfort</h2>
                    <p className="text-gray-500 font-light text-lg leading-relaxed">Beyond the stay, we offer a collection of bespoke services designed to elevate every moment of your journey. From personal concierges to private chauffeurs, your wish is our command.</p>
                </div>
            </section>

            {luxuryServices.map((s, idx) => (
                <section key={idx} className={`py-20 overflow-hidden ${s.reverse ? 'bg-[#f8f5ed]' : 'bg-white'}`}>
                    <div className="container mx-auto px-4">
                        <div className={`flex flex-col ${s.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16`}>
                            <motion.div
                                initial={{ opacity: 0, x: s.reverse ? 50 : -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="w-full md:w-1/2 relative"
                            >
                                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                                    <img src={s.image} alt={s.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-[3s]" />
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: s.reverse ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="w-full md:w-1/2 space-y-8"
                            >
                                <div>
                                    <p className="text-[#C9A24D] font-bold tracking-[0.3em] uppercase text-xs mb-4">{s.subtitle}</p>
                                    <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#0B1C2D] mb-6">{s.title}</h3>
                                    <p className="text-gray-600 font-light text-lg leading-relaxed mb-8">{s.desc}</p>
                                    <div className="space-y-4">
                                        {s.features.map((f, i) => (
                                            <div key={i} className="flex items-center gap-4 text-[#0B1C2D]">
                                                <div className="w-2 h-2 rounded-full bg-[#C9A24D]" />
                                                <span className="font-medium tracking-wide uppercase text-xs">{f}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <Button variant="secondary" className="px-10 border-gray-300">Learn More</Button>
                            </motion.div>
                        </div>
                    </div>
                </section>
            ))}

            <section className="py-24 bg-[#0B1C2D] text-white">
                <div className="container mx-auto px-4">
                    <div className="mb-20 text-center">
                        <h2 className="text-4xl font-serif font-bold mb-4">Core Amenities</h2>
                        <div className="w-20 h-1 bg-[#C9A24D] mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        {categories.map((cat, idx) => (
                            <div key={idx} className="space-y-12">
                                <h3 className="text-[#C9A24D] uppercase tracking-[0.4em] text-xs font-bold border-b border-white/10 pb-4">{cat.title}</h3>
                                <div className="space-y-10">
                                    {cat.services.map((s, i) => (
                                        <div key={i} className="flex gap-6 group">
                                            <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#C9A24D] group-hover:border-[#C9A24D] transition-all duration-500">
                                                <s.icon className="w-6 h-6 text-[#C9A24D] group-hover:text-white transition-colors" />
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold mb-2">{s.name}</h4>
                                                <p className="text-gray-400 font-light text-sm">{s.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
