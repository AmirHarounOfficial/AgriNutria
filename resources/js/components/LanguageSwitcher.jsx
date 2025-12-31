import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function LanguageSwitcher() {
    const { i18n } = useTranslation();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lng;
    };

    return (
        <div className="flex items-center gap-2 bg-black/10 rounded-lg p-1 border border-black/20">
            <button
                onClick={() => changeLanguage('en')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${i18n.language === 'en'
                    ? 'bg-white text-green-900 shadow-sm'
                    : 'text-green-700 hover:text-green-500'
                    }`}
            >
                EN
            </button>
            <button
                onClick={() => changeLanguage('ar')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all font-sans ${ // Use font-sans or specific Arabic font if added
                    i18n.language === 'ar'
                        ? 'bg-white text-green-900 shadow-sm'
                        : 'text-green-700 hover:text-green-500'
                    }`}
            >
                عربي
            </button>
        </div>
    );
}
