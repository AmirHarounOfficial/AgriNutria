import React from 'react';
import { useTranslation } from 'react-i18next';
import PublicLayout from './PublicLayout';
import { Link } from 'react-router-dom';
import { Leaf, Wheat, Carrot, Milk, ArrowRight, Activity, Database, TrendingUp, Settings } from 'lucide-react';

export default function Services() {
    const { t } = useTranslation();

    const services = [
        { title: "Feed Formulation", icon: <Wheat size={48} />, desc: "Expertly balanced recipes optimized for cost and nutritional value using linear programming." },
        { title: "Nutrient Analysis", icon: <Carrot size={48} />, desc: "Detailed breakdown of protein, energy, minerals, and vitamins in every feed mix." },
        { title: "Cost Optimization", icon: <TrendingUp size={48} />, desc: "Reduce feed costs by up to 20% without compromising on animal performance." },
        { title: "Ingredient Database", icon: <Database size={48} />, desc: "Access global standard values or customize with your local ingredient prices." },
        { title: "Health Monitoring", icon: <Activity size={48} />, desc: "diets designed to support specific health goals and life stages." },
        { title: "Custom Integration", icon: <Settings size={48} />, desc: "API access for enterprise integration with your existing farm management software." },
    ];

    return (
        <PublicLayout>
            {/* Page Header */}
            <section className="relative h-[400px] flex items-center justify-center bg-primary overflow-hidden">
                 <div className="absolute inset-0">
                    <img src="/hero.png" alt="Services Header" className="w-full h-full object-cover opacity-30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
                </div>
                <div className="relative z-10 text-center text-white">
                    <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">{t('services', 'Services')}</h1>
                    <div className="flex items-center justify-center gap-2 text-lg font-medium text-accent">
                        <Link to="/" className="hover:text-white transition-colors">{t('home', 'Home')}</Link>
                        <span>&bull;</span>
                        <span>{t('services', 'Services')}</span>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 bg-surface bg-[url('/pattern-bg.png')]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="text-center mb-16 max-w-3xl mx-auto">
                        <span className="text-secondary font-bold uppercase tracking-widest text-sm block mb-2 font-heading">What We Offer</span>
                        <h2 className="text-5xl font-heading font-bold text-primary">Premium Feed Solutions</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <ServiceBox key={index} {...service} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-accent relative overflow-hidden">
                 <div className="absolute inset-0 bg-[url('/pattern-bg.png')] opacity-10"></div>
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                     <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">Ready to Optimize Your Feed?</h2>
                     <p className="text-primary/80 text-xl mb-10 max-w-2xl mx-auto font-medium">Join thousands of farmers achieving better efficiency with AgriNutria today.</p>
                     <div className="flex justify-center gap-6">
                         <Link to="/register" className="bg-primary text-white px-10 py-4 rounded-xl font-bold font-heading uppercase tracking-wider hover:bg-white hover:text-primary transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                             Start Now
                         </Link>
                         <Link to="/contact" className="bg-white text-primary px-10 py-4 rounded-xl font-bold font-heading uppercase tracking-wider hover:bg-primary hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                             Contact Us
                         </Link>
                     </div>
                 </div>
            </section>
        </PublicLayout>
    );
}

function ServiceBox({ title, icon, desc }) {
    return (
        <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group border border-gray-100/50">
            <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center text-primary mb-6 group-hover:bg-accent group-hover:text-primary transition-colors duration-300">
                {icon}
            </div>
            <h3 className="text-2xl font-bold font-heading text-primary mb-4 group-hover:text-secondary transition-colors">{title}</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">{desc}</p>
            <div className="w-10 h-1 bg-gray-100 group-hover:bg-accent group-hover:w-full transition-all duration-500"></div>
        </div>
    )
}
