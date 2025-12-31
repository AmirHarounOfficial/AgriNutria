import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import PublicLayout from './PublicLayout';
import { Link } from 'react-router-dom';
import { Leaf, Check, Users, Target, Heart, ArrowRight } from 'lucide-react';

export default function About() {
    const { t } = useTranslation();

    return (
        <PublicLayout>
            {/* Page Header */}
            <section className="relative h-[400px] flex items-center justify-center bg-primary overflow-hidden">
                 <div className="absolute inset-0">
                    <img src="/hero.png" alt="About Header" className="w-full h-full object-cover opacity-30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
                </div>
                <div className="relative z-10 text-center text-white">
                    <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">{t('about_us', 'About Us')}</h1>
                    <div className="flex items-center justify-center gap-2 text-lg font-medium text-accent">
                        <Link to="/" className="hover:text-white transition-colors">{t('home', 'Home')}</Link>
                        <span>&bull;</span>
                        <span>{t('about_us', 'About Us')}</span>
                    </div>
                </div>
            </section>

            {/* Intro Section */}
            <section className="py-24 bg-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                         <div className="relative">
                            <div className="rounded-2xl overflow-hidden shadow-2xl relative z-10">
                                <img src="/bg-feature-2.jpg" alt="About" className="w-full h-auto" />
                                <div className="absolute bottom-0 left-0 right-0 bg-white/95 p-8 m-6 rounded-xl shadow-lg border-l-4 border-accent">
                                    <p className="text-xl font-heading font-bold text-primary mb-1">25+ Years of Experience</p>
                                    <p className="text-sm text-gray-500">Leading the industry in feed formulation.</p>
                                </div>
                            </div>
                            <Leaf className="absolute -top-10 -right-10 text-accent/20 w-64 h-64 rotate-45 z-0" />
                        </div>

                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="w-10 h-1 bg-accent"></span>
                                <span className="text-secondary font-bold uppercase tracking-widest text-sm font-heading">Get to Know Us</span>
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-6 leading-tight">
                                We're Building the Future <br /> of <span className="text-accent underline decoration-4 decoration-primary/20">Sustainable</span> Farming
                            </h2>
                            <p className="text-lg text-text-main mb-8 leading-relaxed">
                                At AgriNutria, we combine data science with animal nutrition to empower farmers worldwide. Our mission is to reduce feed costs while optimizing animal health and performance through precision formulation.
                            </p>
                            
                            <div className="space-y-4 mb-10">
                                <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                    <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                                        <Target size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary text-lg">Our Mission</h4>
                                        <p className="text-sm text-gray-500">To make precision nutrition accessible to every farmer.</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                    <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                                        <Heart size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary text-lg">Our Values</h4>
                                        <p className="text-sm text-gray-500">Sustainability, Innovation, and Integrity.</p>
                                    </div>
                                </div>
                            </div>

                            <Link to="/contact" className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-4 rounded-xl font-bold font-heading uppercase tracking-wider hover:bg-primary hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                                Contact Us <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

             {/* Stats Section */}
             <section className="py-20 bg-primary text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <StatItem count="8k+" label="Active Users" />
                        <StatItem count="150+" label="Countries" />
                        <StatItem count="500k" label="Formulations" />
                        <StatItem count="99%" label="Satisfaction" />
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="text-center mb-16 max-w-3xl mx-auto">
                        <span className="text-secondary font-bold uppercase tracking-widest text-sm block mb-2 font-heading">Expert People</span>
                        <h2 className="text-5xl font-heading font-bold text-primary">Meet Our Team</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                         <TeamMember name="Dr. Sarah Johnson" role="Chief Nutritionist" image="/bg-feature-1.jpg" />
                         <TeamMember name="David Miller" role="Senior Agronomist" image="/bg-feature-2.jpg" />
                         <TeamMember name="Emily Davis" role="Operations Manager" image="/bg-feature-3.jpg" />
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}

function StatItem({ count, label }) {
    return (
        <div className="p-6">
            <h3 className="text-5xl font-heading font-bold text-accent mb-2">{count}</h3>
            <p className="text-gray-300 font-medium tracking-wide uppercase text-sm">{label}</p>
        </div>
    );
}

function TeamMember({ name, role, image }) {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg group">
            <div className="relative overflow-hidden aspect-[4/5] bg-gray-200">
                 {/* Placeholder for real team images */}
                 <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/40 transition-colors"></div>
                 {/* <img src={image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" /> */}
                 <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary/90 to-transparent pt-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                     <div className="flex gap-4 justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                         {/* Social Icons Placeholder */}
                         <div className="w-8 h-8 rounded-full bg-accent text-primary flex items-center justify-center font-bold">in</div>
                         <div className="w-8 h-8 rounded-full bg-accent text-primary flex items-center justify-center font-bold">t</div>
                     </div>
                 </div>
            </div>
            <div className="p-8 text-center relative bg-white">
                 <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-accent rounded-full border-4 border-white flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-md">
                     <Users size={20} />
                 </div>
                <h3 className="text-xl font-bold font-heading text-primary mt-4 mb-1">{name}</h3>
                <p className="text-secondary text-sm font-bold uppercase tracking-wider">{role}</p>
            </div>
        </div>
    )
}
