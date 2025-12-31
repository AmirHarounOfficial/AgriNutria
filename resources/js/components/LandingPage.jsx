import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import PublicLayout from './PublicLayout';
import { 
    Leaf, Wheat, Carrot, Milk, ArrowRight, Check, Phone 
} from 'lucide-react';

export default function LandingPage() {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    return (
        <PublicLayout>
            {/* Hero Section (Agriox Slider Style) */}
            <section className="relative h-[600px] lg:h-[800px] bg-secondary-light overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img src="/hero.png" alt="Hero Background" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-primary/40 mix-blend-multiply"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center z-10">
                    <div className="max-w-2xl text-white">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex items-center gap-4 mb-6"
                        >
                            <div className="h-px w-12 bg-accent"></div>
                            <span className="text-accent font-handwriting text-3xl font-bold block">
                                We’re producing natural goods
                            </span>
                        </motion.div>
                        
                        <motion.h1 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-6xl lg:text-8xl font-heading font-bold leading-none mb-8"
                        >
                            Welcome to <br />
                            <span className="text-white relative inline-block">
                                AgriNutria
                                <Leaf className="absolute -top-6 -right-12 text-accent w-16 h-16 opacity-80 rotate-12" />
                            </span>
                            <br /> Farm
                        </motion.h1>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="text-xl text-gray-200 mb-12 max-w-lg font-sans leading-relaxed"
                        >
                            Scientifically optimized feed formulations for better yields, lower costs, and healthier livestock.
                        </motion.p>
                        
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="flex flex-wrap gap-4"
                        >
                           <Link to="/register" className="bg-accent text-primary px-10 py-5 rounded-2xl font-bold font-heading uppercase tracking-wider hover:bg-white hover:text-primary transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                                {t('start_formulating_free')}
                           </Link>
                           <Link to="/about" className="border-2 border-white text-white px-10 py-5 rounded-2xl font-bold font-heading uppercase tracking-wider hover:bg-white hover:text-primary transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                                Discover More
                           </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Section (Icons Grid) */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8 -mt-32 relative z-20">
                        <FeatureBox 
                            title={t('ai_analyze_title', 'Best Quality Standards')} 
                            image="/images/ai.png" // Placeholder path
                            icon={<Wheat size={48} className="text-primary" />}
                        />
                         <FeatureBox 
                            title={t('precision_analysis', 'Smart Organic Services')} 
                            image="/images/analysis.png" 
                            icon={<Carrot size={48} className="text-primary" />}
                        />
                         <FeatureBox 
                            title={t('cloud_library', 'Agriculture Products')} 
                            image="/images/cloud.png" 
                            icon={<Leaf size={48} className="text-primary" />}
                            isAccent
                        />
                    </div>
                </div>
            </section>

             {/* About Section */}
             <section className="py-24 bg-surface overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left Image Side */}
                        <div className="relative">
                            <div className="rounded-tr-[100px] rounded-bl-[100px] overflow-hidden shadow-2xl relative z-10 group">
                                <img src="/auth-bg.png" alt="About" className="w-full h-auto transform scale-105 group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/0 transition-colors duration-500"></div>
                            </div>
                            {/* Floating Counter */}
                            <div className="absolute top-10 -left-10 bg-white p-8 rounded-2xl shadow-xl z-20 animate-bounce-slow hidden md:block border-l-4 border-accent">
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full">
                                        <Leaf className="text-primary w-8 h-8" />
                                    </div>
                                    <div>
                                        <span className="block text-4xl font-heading font-bold text-primary">87,600</span>
                                        <span className="text-xs text-text-main font-bold uppercase tracking-wider">Formulations Created</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Content Side */}
                        <div>
                             <div className="mb-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <img src="/leaf-icon.png" alt="" className="w-8 h-8 opacity-50" />
                                    <span className="text-secondary font-bold uppercase tracking-widest text-sm font-heading">Our Introduction</span>
                                </div>
                                <h2 className="text-5xl font-heading font-bold text-primary mt-2 leading-tight">
                                    Precision Nutrition <br /> & Organic Feed
                                </h2>
                             </div>
                             <p className="text-text-main text-lg mb-8 leading-relaxed">
                                {t('hero_subtitle', 'AgriNutria helps you formulate the perfect feed mix using advanced AI algorithms.')}
                             </p>
                             
                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-10">
                                 {['Scientifically Proven Results', 'Cost Reduction Strategies', 'Real-time Nutrient Analysis', 'Global Ingredient Database'].map((item, i) => (
                                     <div key={i} className="flex items-center gap-3">
                                         <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center text-primary text-[10px] font-bold">
                                            <Check size={12} strokeWidth={4} />
                                         </div>
                                         <span className="font-heading font-black text-gray-700 text-sm">{item}</span>
                                     </div>
                                 ))}
                             </div>
                             
                             <div className="flex items-center gap-8">
                                 <Link to="/register" className="bg-primary text-white px-10 py-4 rounded-xl font-bold font-heading uppercase text-sm tracking-wider hover:bg-accent hover:text-primary transition-colors shadow-lg">
                                    Discover More
                                 </Link>
                                 <div className="flex items-center gap-4 group cursor-pointer">
                                     <div className="w-14 h-14 rounded-full border-2 border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                         <Phone size={24} />
                                     </div>
                                     <div>
                                         <p className="text-xs font-bold uppercase text-accent">Call Anytime</p>
                                         <p className="text-xl font-bold text-primary font-heading">666 888 0000</p>
                                     </div>
                                 </div>
                             </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-24 bg-gray-50 bg-[url('/pattern-bg.png')]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <img src="/leaf-icon.png" className="w-6 h-6 mx-auto mb-2 opacity-30" />
                        <span className="text-secondary font-bold uppercase tracking-widest text-sm block mb-2 font-heading">What we're doing</span>
                        <h2 className="text-5xl font-heading font-bold text-primary">Services We Offer</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <ServiceCard title="Feed Formulation" icon={<Wheat size={40} />} />
                        <ServiceCard title="Nutrient Analysis" icon={<Carrot size={40} />} />
                        <ServiceCard title="Cost Optimization" icon={<Leaf size={40} />} />
                        <ServiceCard title="Consultation" icon={<Milk size={40} />} />
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}

// Subcomponents

function FeatureBox({ title, image, icon, isAccent }) {
    return (
        <div className="relative group overflow-hidden rounded-2xl shadow-lg bg-white">
            <div className={`aspect-[4/5] bg-gray-100 relative overflow-hidden`}>
                {/* Image Placeholder */}
                <div className="absolute inset-0 bg-gray-200">
                    {/* Placeholder image logic or real image */}
                    <img src={image} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors"></div>
                </div>
                
                 <div className="absolute top-8 left-8 bg-white w-24 h-24 rounded-full shadow-xl z-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 relative">
                     {icon}
                     <div className="absolute -bottom-2 -right-2 bg-accent text-primary text-xs font-bold w-8 h-8 flex items-center justify-center rounded-full border-2 border-white">+</div>
                 </div>
                 
                 {/* Gradient Overlay - Fixed to use Theme Colors */}
                 <div className="absolute bottom-0 left-0 right-0 p-8 pt-24 bg-gradient-to-t from-primary-dark via-primary/80 to-transparent">
                     <h3 className="text-white text-2xl font-bold font-heading mb-4 hover:text-accent transition-colors cursor-pointer">{title}</h3>
                     <a href="#" className="text-accent uppercase font-bold text-xs tracking-widest flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                         Read More <ArrowRight size={14} />
                     </a>
                 </div>
            </div>
        </div>
    );
}

function ServiceCard({ title, icon }) {
    return (
        <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center border-b-4 border-transparent hover:border-accent group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            
            <div className="w-24 h-24 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-300 group-hover:text-primary text-gray-400">
                {icon}
            </div>
            
            <h3 className="text-xl font-bold font-heading text-primary mb-4">{title}</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">Lorem ipsu dolor sit am adipi we help you ensure.</p>
            
            <a href="#" className="inline-flex w-10 h-10 rounded-full border border-gray-200 text-gray-400 items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all">
                <ArrowRight size={18} />
            </a>
        </div>
    )
}
