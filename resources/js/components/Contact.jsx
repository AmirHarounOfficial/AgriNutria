import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import PublicLayout from './PublicLayout';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Clock, Send, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
    const { t } = useTranslation();
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    
    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle submission logic (would typically be an API call)
        alert('Message sent! (Demo)');
    };

    return (
        <PublicLayout>
            {/* Page Header */}
            <section className="relative h-[400px] flex items-center justify-center bg-primary overflow-hidden">
                 <div className="absolute inset-0">
                    <img src="/hero.png" alt="Contact Header" className="w-full h-full object-cover opacity-30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
                </div>
                <div className="relative z-10 text-center text-white">
                    <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">{t('contact', 'Contact Us')}</h1>
                    <div className="flex items-center justify-center gap-2 text-lg font-medium text-accent">
                        <Link to="/" className="hover:text-white transition-colors">{t('home', 'Home')}</Link>
                        <span>&bull;</span>
                        <span>{t('contact', 'Contact Us')}</span>
                    </div>
                </div>
            </section>

            {/* Contact Content */}
            <section className="py-24 bg-surface relative overflow-hidden">
                <Leaf className="absolute top-20 left-10 text-primary/5 w-64 h-64 -rotate-12 pointer-events-none" />
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Contact Info */}
                        <div>
                             <div className="flex items-center gap-2 mb-4">
                                <span className="w-10 h-1 bg-accent"></span>
                                <span className="text-secondary font-bold uppercase tracking-widest text-sm font-heading">Get in Touch</span>
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-8 leading-tight">
                                Have Questions? <br /> We're Here to Help.
                            </h2>
                            <p className="text-lg text-text-main mb-12 leading-relaxed">
                                Whether you're a small farm or a large enterprise, our team represents the best in the industry. Reach out to us for any inquiries about our formulation services.
                            </p>

                            <div className="space-y-8">
                                <ContactItem icon={<Phone size={24} />} title="Call Anytime" content="666 888 0000" sub="Free support line" />
                                <ContactItem icon={<Mail size={24} />} title="Send Email" content="needhelp@agrinutria.com" sub="We reply within 24h" />
                                <ContactItem icon={<MapPin size={24} />} title="Visit Us" content="80 Broklyn Golden Street" sub="USA, New York" />
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white p-10 rounded-2xl shadow-xl border-t-4 border-accent">
                            <h3 className="text-2xl font-heading font-bold text-primary mb-6">{t('send_message', 'Send a Message')}</h3>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <input 
                                        name="name" 
                                        placeholder={t('your_name', 'Your Name')} 
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-6 py-4 outline-none focus:border-accent focus:bg-white transition-colors"
                                        required 
                                        onChange={handleChange}
                                    />
                                    <input 
                                        name="email" 
                                        type="email"
                                        placeholder={t('your_email', 'Your Email')} 
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-6 py-4 outline-none focus:border-accent focus:bg-white transition-colors"
                                        required
                                        onChange={handleChange}
                                    />
                                </div>
                                <input 
                                    name="subject" 
                                    placeholder={t('subject', 'Subject')} 
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-6 py-4 outline-none focus:border-accent focus:bg-white transition-colors"
                                    required
                                    onChange={handleChange}
                                />
                                <textarea 
                                    name="message" 
                                    rows="4" 
                                    placeholder={t('message', 'Write Message')} 
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-6 py-4 outline-none focus:border-accent focus:bg-white transition-colors resize-none"
                                    required
                                    onChange={handleChange}
                                ></textarea>
                                
                                <button type="submit" className="bg-primary text-white px-10 py-4 rounded-xl font-bold font-heading uppercase text-sm tracking-wider hover:bg-accent hover:text-primary transition-all shadow-lg hover:shadow-xl w-full flex items-center justify-center gap-2 group">
                                    {t('send_message', 'Send Message')} <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Placeholder */}
            <section className="h-[400px] w-full bg-gray-200 relative">
                 <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-heading font-bold text-xl">
                     <MapPin size={48} className="mb-2" />
                     Google Map Integration
                 </div>
                 {/* <iframe src="..." className="w-full h-full border-0" allowFullScreen loading="lazy"></iframe> */}
            </section>
        </PublicLayout>
    );
}

function ContactItem({ icon, title, content, sub }) {
    return (
         <div className="flex items-start gap-4 group">
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 shrink-0">
                {icon}
            </div>
            <div>
                <p className="text-secondary font-bold text-sm uppercase tracking-wide mb-1">{title}</p>
                <h4 className="text-xl font-heading font-bold text-primary mb-1">{content}</h4>
                 <p className="text-gray-400 text-sm">{sub}</p>
            </div>
        </div>
    )
}
