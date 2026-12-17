import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '../../../components/Common/ScrollReveal';
import { SplitTitle } from '../../../components/Common/SplitTitle';

const basePath = process.env.BASE_PATH || '';

const LOGOS = [
    { src: '/consulting-page-images/Asian_Development_Bank_logo.svg.png', alt: 'Asian Development Bank (ADB)' },
    { src: '/consulting-page-images/BVI.jpg', alt: 'Botswana Vaccine Institute (BVI)' },
    { src: '/consulting-page-images/CII.jpg', alt: 'Confederation of Indian Industry (CII)' },
    { src: '/consulting-page-images/MOH-Ethiopia.jpg', alt: 'Ministry of Health - Ethiopia' },
    { src: '/consulting-page-images/International_AIDS_Vaccine_Initiative_logo.svg.png', alt: 'International AIDS Vaccine Initiative (IAVI)' },
    { src: '/consulting-page-images/pradan-logo-1.png', alt: 'PRADAN (Professional Assistance for Development Action)' },
    { src: '/consulting-page-images/TCSB.png', alt: 'Ministry of Health of the Republic of Turkey (Türkiye Cumhuriyeti Sağlık Bakanlığı)' },
    { src: '/consulting-page-images/unopsv1-01.jpg', alt: 'United Nations Office for Project Services (UNOPS)' },
    { src: '/consulting-page-images/WHO-Logo-new.jpeg', alt: 'World Health Organization (WHO)' },
    { src: '/consulting-page-images/sbi-caps.png', alt: 'SBI Capital Markets Limited (SBICAPS)' },
];

import { useLanguage } from '../../../context/LanguageContext';

const ClientsSection = () => {
    const { t } = useLanguage();

    const partnersTitle = t('trustedPartners.title') || (
        (t('common.trustedBy') && t('common.globalPartners'))
            ? `${t('common.trustedBy')} ${t('common.globalPartners')}`
            : "Trusted by Global Partners"
    );

    return (
        <section className="py-24 bg-white font-sans border-t border-slate-100 overflow-hidden">
            <div className="max-w-[1300px] mx-auto px-6 mb-16 text-center">
                <ScrollReveal direction="up">
                    <h2 className="text-[24px] md:text-[42px] font-medium tracking-wide leading-tight">
                        <SplitTitle title={partnersTitle} />
                    </h2>
                </ScrollReveal>
            </div>

            {/* Desktop Grid Layout */}
            <div className="hidden md:block max-w-5xl mx-auto px-6">
                <div className="grid grid-cols-5 gap-x-16 gap-y-12">
                    {LOGOS.map((logo, index) => (
                        <div 
                            key={index} 
                            className="flex items-center justify-center h-[75px] w-full"
                        >
                            <img 
                                src={`${basePath}${logo.src}`} 
                                alt={logo.alt} 
                                className="max-w-full max-h-[75px] w-auto h-auto object-contain"
                                style={{ maxWidth: '100%', maxHeight: '75px', width: 'auto', height: 'auto' }}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Mobile Auto Slider (Marquee) */}
            <div className="block md:hidden w-full overflow-hidden">
                <motion.div
                    className="flex items-center gap-12 whitespace-nowrap min-w-max pr-12"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ ease: "linear", duration: 15, repeat: Infinity }}
                >
                    {[...LOGOS, ...LOGOS].map((logo, index) => (
                        <div 
                            key={index} 
                            className="w-[150px] h-[60px] flex items-center justify-center p-2 flex-shrink-0 shrink-0"
                        >
                            <img 
                                src={`${basePath}${logo.src}`} 
                                alt={logo.alt} 
                                className="max-w-full max-h-full w-auto h-auto object-contain"
                                style={{ maxWidth: '100%', maxHeight: '100%', width: 'auto', height: 'auto' }}
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ClientsSection;
