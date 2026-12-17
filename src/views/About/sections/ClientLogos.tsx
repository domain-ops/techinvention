import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '../../../components/Common/ScrollReveal';
import { SplitTitle } from '../../../components/Common/SplitTitle';

const basePath = process.env.BASE_PATH || '';

// Row 1 Static Paths
const ROW_1 = [
    { src: '/consulting-page-images/Asian_Development_Bank_logo.svg.png', alt: 'Asian Development Bank (ADB)' },
    { src: '/consulting-page-images/BVI.jpg', alt: 'Botswana Vaccine Institute (BVI)' },
    { src: '/consulting-page-images/CII.jpg', alt: 'Confederation of Indian Industry (CII)' },
    { src: '/consulting-page-images/MOH-Ethiopia.jpg', alt: 'Ministry of Health - Ethiopia' },
    { src: '/consulting-page-images/International_AIDS_Vaccine_Initiative_logo.svg.png', alt: 'International AIDS Vaccine Initiative (IAVI)' },
];

// Row 2 Static Paths
const ROW_2 = [
    { src: '/consulting-page-images/pradan-logo-1.png', alt: 'PRADAN (Professional Assistance for Development Action)' },
    { src: '/consulting-page-images/TCSB.png', alt: 'Ministry of Health of the Republic of Turkey (Türkiye Cumhuriyeti Sağlık Bakanlığı)' },
    { src: '/consulting-page-images/unopsv1-01.jpg', alt: 'United Nations Office for Project Services (UNOPS)' },
    { src: '/consulting-page-images/WHO-Logo-new.jpeg', alt: 'World Health Organization (WHO)' },
    { src: '/consulting-page-images/sbi-caps.png', alt: 'SBI Capital Markets Limited (SBICAPS)' },
];

import { useLanguage } from '../../../context/LanguageContext';

const ClientLogos = () => {
    const { t } = useLanguage();
    // We repeat the array 4 times to ensure it covers even large screens (up to 4K)
    // and translate by exactly 25% (one full cycle) for a seamless loop.
    const ROW_1_REPEATED = [...ROW_1, ...ROW_1, ...ROW_1, ...ROW_1];
    const ROW_2_REPEATED = [...ROW_2, ...ROW_2, ...ROW_2, ...ROW_2];

    const partnersTitle = (typeof t('trustedPartners.title') === 'string' && t('trustedPartners.title') !== 'trustedPartners.title')
        ? t('trustedPartners.title')
        : (t('common.trustedBy') && t('common.globalPartners'))
            ? `${t('common.trustedBy')} ${t('common.globalPartners')}`
            : "Trusted by Global Partners";

    return (
        <section className="py-24 bg-white font-sans border-t border-slate-100 overflow-hidden">
            <div className="max-w-[1300px] mx-auto px-6 mb-16 text-center">
                <ScrollReveal direction="up">
                    <h2 className="text-[24px] md:text-[42px] font-medium tracking-wide leading-tight">
                        <SplitTitle title={partnersTitle} />
                    </h2>
                </ScrollReveal>
            </div>

            <div className="w-full relative flex flex-col gap-10">
                {/* Marquee Row 1 (Moves Left) */}
                <div className="flex w-full overflow-hidden">
                    <motion.div
                        className="flex items-center gap-10 md:gap-16 whitespace-nowrap min-w-max pr-10 md:pr-16"
                        animate={{ x: ["0%", "-25%"] }}
                        transition={{ ease: "linear", duration: 20, repeat: Infinity }}
                    >
                        {ROW_1_REPEATED.map((logo, index) => (
                            <div 
                                key={`row1-${index}`} 
                                className="w-[140px] h-[70px] md:w-[190px] md:h-[95px] shrink-0 flex-shrink-0 flex items-center justify-center p-2"
                            >
                                <img 
                                    src={`${basePath}${logo.src}`} 
                                    alt={logo.alt} 
                                    loading="lazy"
                                    decoding="async"
                                    className="max-w-full max-h-full w-auto h-auto object-contain"
                                    style={{ maxWidth: '100%', maxHeight: '100%', width: 'auto', height: 'auto' }}
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Marquee Row 2 (Moves Right) */}
                <div className="flex w-full overflow-hidden">
                    <motion.div
                        className="flex items-center gap-10 md:gap-16 whitespace-nowrap min-w-max pr-10 md:pr-16"
                        animate={{ x: ["-25%", "0%"] }}
                        transition={{ ease: "linear", duration: 20, repeat: Infinity }}
                    >
                        {ROW_2_REPEATED.map((logo, index) => (
                            <div 
                                key={`row2-${index}`} 
                                className="w-[140px] h-[70px] md:w-[190px] md:h-[95px] shrink-0 flex-shrink-0 flex items-center justify-center p-2"
                            >
                                <img 
                                    src={`${basePath}${logo.src}`} 
                                    alt={logo.alt} 
                                    loading="lazy"
                                    decoding="async"
                                    className="max-w-full max-h-full w-auto h-auto object-contain"
                                    style={{ maxWidth: '100%', maxHeight: '100%', width: 'auto', height: 'auto' }}
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default ClientLogos;
