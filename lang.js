// Language switcher script
const translations = {
    sk: {
        // Navigation
        home: 'Domov',
        about: 'O nás',
        certificates: 'Certifikáty',
        contact: 'Kontakty',
        
        // Hero section
        heroTitle: 'CHEMICKÉ INOVÁCIE PRE VÁŠ POKROK',
        heroSubtitle: 'Spoľahlivé chemické riešenia, certifikovaná kvalita a odborné poradenstvo pre priemysel aj laboratóriá.',
        
        // Features
        reliability: 'SPOĽAHLIVOSŤ',
        reliabilityText: 'V dynamickom svete priemyslu a výskumu je spoľahlivosť kľúčová. Spolupracujeme s lídrami v distribúcii vysokokvalitných chemikálií pre priemyselné a laboratórne využitie.',
        
        expertise: 'ODBORNÉ PORADENSTVO A PODPORA',
        expertiseText: 'Naším cieľom je nielen poskytovať chemikálie, ale aj ponúkať odborné poradenstvo. Náš tím odborníkov rozumie vašim potrebám a dodáva riešenia presne na mieru.',
        
        products: 'ŠIROKỲ SORTIMENT PRODUKTOV',
        productsText: 'Sme hrdí na širokỳ sortiment produktov — od základných chemikálií po špecializované zlúčeniny a ekologicky šetrné riešenia. Zaručujeme kvalitu každej dodávky.',
        
        // Icon cards
        certifiedQuality: 'Certifikovaná kvalita',
        certifiedQualityText: 'Všetky produkty podliehajú prísnym kvalitativnym testom a sú certifikované podľa medzinárodných noriem.',
        
        experience: 'Dlhoročné skúsenosti',
        experienceText: 'Viac ako 20 rokov praxe v chemickom priemysle. Trusted partner pre stovky firiem.',
        
        flexibility: 'Flexibilita objednávok',
        flexibilityText: 'Prispôsobujeme sa vašim potrebám. Možnosť individuálneho balenia a personalizácie.',
        
        individualApproach: 'Individuálny prístup',
        individualApproachText: 'Každý klient je pre nás jedinečný. Personalizované konzultácie a podpora pri výbere produktov.',
        
        expertAdvice: 'Odborné poradenstvo',
        expertAdviceText: 'Náš tím chemikov a odborníkov je stále pripravený pomôcť s technickými otázkami a riešeniami.',
        
        wideRange: 'Široký sortiment',
        wideRangeText: 'Rozsiahly výber chemických produktov a laboratorného vybavenia od svetových výrobcov.',
        
        exclusiveDistributor: 'Výhradný distribútor',
        exclusiveDistributorText: 'Oficiálny partner viacerých prémiumových značiek v sektore chemických produktov.',
        
        // Footer
        information: 'INFORMÁCIE',
        termsConditions: 'Všeobecné obchodné podmienky',
        privacyCookies: 'Ochrana osobných údajov a Cookies',
        complaintsProcedure: 'Reklamačný poriadok',
        withdrawalForm: 'Formulár na odstúpenie od zmluvy',
        complaintForm: 'Reklamačný formulár',
        
        quickLinks: 'RÝCHLE ODKAZY',
        homeFooter: 'Domov',
        aboutFooter: 'O nás',
        contactFooter: 'Kontakty',
        discounts: 'Zľavy',
        
        contactInfo: 'KONTAKTNÉ INFORMÁCIE',
        companyName: 'STELACHEM spol. s r.o.',
        companyAddress: 'Karpatská nám. 10A 831 06 Bratislava',
        facturatecompanyAddress: 'Fakturačná adresa: Karpatská nám. 10A<br>831 06 Bratislava',
        postalcompanyAddress: 'Poštová adresa: Glejovka 18, P.O.Box 98<br>902 03 Pezinok',
        ncompanyAddress: 'Adresa prevádzky: Glejovka 18<br>902 03 Pezinok',
        phone: '00421 903 481 012',
        email: 'stelachem@stelachem.sk',
        openingHours: 'OTVÁRACIE HODINY',
        firmLabel: 'STELACHEM',
        warehouseLabel: 'SKLAD',
        hoursCompanyWeekdays: 'Po – Št: 7:00 – 15:30',
        hoursCompanyFriday: 'Pi: 7:00 – 13:00',
        hoursWarehouseWeekdays: 'Po – Št: 8:30 – 11:30 | 12:00 – 14:30',
        hoursWarehouseFriday: 'Pi: 8:30 – 11:30 | 12:00 – 12:30',
        
        copyright: '© 2026 Stelachem.sk, Všetky práva vyhradené.',
        
        // About page
        aboutPageTitle: 'O NÁS',
        block1Title: 'VŠETKO PRE LABORATÓRIUM – POD JEDNOU STRECHOU.',
        block1Text: 'Od základných chemikálií až po špičkové prístroje – pomáhame laboratóriám naprieč všetkými odvetviami zabezpečiť hladký a efektívny chod. Či už pôsobíte vo zdravotníctve, farmácii, priemysle, školstve alebo vo výskume, u nás nájdete všetko, čo potrebujete.',
        
        block2Title: 'ŠPECIALISTI NA CHÉMIU',
        block2Text: 'S hrdosťou pôsobíme ako výhradný distribútor slovenského výrobcu MIKROCHEM, svetového lídra ACROS Organics a portfólia ThermoScientific. Vďaka týmto partnerstvám vám vieme ponúknuť kvalitné a overené chemikálie a laboratórne produkty, ktoré sú zárukou spoľahlivosti.',
        
        block3Title: 'ODBORNÉ PORADENSTVO AKO PRIDANÁ HODNOTA',
        block3Text: 'Náš tím skúsených odborníkov je pripravený poradiť pri výbere správneho riešenia aj v tých najnáročnejších situáciách. Sme tu, aby vaše laboratórium fungovalo bez problémov – bezpečne a efektívne.',
        
        block4Title: 'KVALITA A BEZPEČNOSŤ NA PRVOM MIESTE',
        block4Text: 'Naše aktivity sú riadené podľa najvyšších štandardov kvality a environmentálneho manažérstva. Pravidelne prechádzame auditmi, aby sme vám mohli garantovať spoľahlivosť a bezpečnosť našich riešení.',

        // Certificates page
        certificatesPageTitle: 'CERTIFIKÁTY',
        certificatesEyebrow: 'Certifikáty',
        certificatesTitle: 'CERTIFIKÁTY KVALITY A ENVIRONMENTU',
        certificatesSubtitle: 'Kliknite na certifikát a otvorí sa PDF dokument.',
        certIso9001EnTitle: 'ISO 9001:2015 – EN',
        certIso9001EnText: 'Systém manažérstva kvality v anglickom jazyku.',
        certIso9001SkTitle: 'ISO 9001:2015 – SK',
        certIso9001SkText: 'Systém manažérstva kvality v slovenskom jazyku.',
        certIso14001EnTitle: 'ISO 14001:2015 – EN',
        certIso14001EnText: 'Systém environmentálneho manažérstva v anglickom jazyku.',
        certIso14001SkTitle: 'ISO 14001:2015 – SK',
        certIso14001SkText: 'Systém environmentálneho manažérstva v slovenskom jazyku.',

        // Signature section (home)
        signatureEyebrow: 'PRE LABORATÓRIÁ AJ VÝROBU',
        signatureTitle: 'MODERNÁ CHÉMIA, ISTOTA V KAŽDOM KROKU',
        signatureSubtitle: 'Spájame overených výrobcov, precíznu logistiku a odborné poradenstvo, aby ste mali stabilné výsledky a pokojný chod laboratória.',
        signatureCard1Title: 'SPOĽAHLIVOSŤ, KTORÚ VIDÍTE V MERANÍ',
        signatureCard1Text: 'Každá dodávka prechádza kontrolou kvality a je dohľadateľná od výrobcu až po vaše pracovisko.',
        signatureCard1Tag1: 'Traceability',
        signatureCard1Tag2: 'Stabilné šarže',
        signatureCard2Title: 'ODBORNÉ PORADENSTVO S JASNÝM CIEĽOM',
        signatureCard2Text: 'Pomôžeme vám vybrať správne chemikálie, nastaviť proces a nájsť riešenie, ktoré šetrí čas aj rozpočet.',
        signatureCard2Tag1: 'Konzultácie',
        signatureCard2Tag2: 'Riešenia na mieru',
        signatureCard3Title: 'ŠIROKÝ SORTIMENT PRE CELÝ CYKLUS PRÁCE',
        signatureCard3Text: 'Od základných činidiel po špeciality, prístroje a spotrebný materiál. Všetko pripravené pre efektívny chod laboratória.',
        signatureCard3Tag1: 'Komplexná ponuka',
        signatureCard3Tag2: 'Rýchla dostupnosť',
        signatureCard4Title: 'VÝHRADNÝ DISTRIBÚTOR PRE FIRMU MIKROCHEM',
        signatureCard4Text: 'Zabezpečujeme originálne produkty Mikrochem s plnou dokumentáciou, stabilnými šaržami a rýchlou dostupnosťou.',
        signatureCard4Tag1: 'MIKROCHEM',
        signatureCard4Tag2: 'Oficiálny partner',
        signatureMetric1Title: 'CERTIFIKOVANÁ KVALITA',
        signatureMetric1Text: 'Overené normy a postupy',
        signatureMetric2Title: 'INDIVIDUÁLNY PRÍSTUP',
        signatureMetric2Text: 'Riešenia podľa vašich potrieb',
        signatureMetric3Title: 'DLHOROČNÁ PRAX',
        signatureMetric3Text: 'Stabilný partner pre laboratóriá',

        heroPrevLabel: 'Predchádzajúci',
        heroNextLabel: 'Nasledujúci',

        heroSlides: [
            {
                image: 'assets/images/chemia.jpg',
                title: 'Chemikálie',
                text: 'Základné aj špecializované chemikálie pre výrobu, výskum a analýzu.'
            },
            {
                image: 'assets/images/spotrebnymaterial.avif',
                title: 'Spotrebný materiál',
                text: 'Rukavice, filtračné materiály, čistiace prostriedky a každodenný spotrebný materiál, na ktorý sa môžete v laboratóriu spoľahnúť.'
            },
            {
                image: 'assets/images/laboratornepistroje.jpg',
                title: 'Laboratórne prístroje',
                text: 'Presná meracia technika a moderné laboratórne prístroje, ktoré posúvajú vašu analýzu, kontrolu kvality a výskum na vyššiu úroveň.'
            }
        ],

        // About split section
        aboutEyebrow: 'O Stelachem',
        aboutTitle: 'PRESNÁ CHÉMIA S ĽUDSKOU PODPOROU',
        aboutIntro: 'Spájame overených výrobcov, bezpečné zaobchádzanie a praktické poradenstvo, aby vaše laboratórium fungovalo plynule a s konzistentnými výsledkami. Či pôsobíte v zdravotníctve, farmácii, priemysle alebo výskume, pomáhame vám zostať sústredení na vedu.',
        aboutStat1Title: '20+ rokov',
        aboutStat1Text: 'praxe v odbore',
        aboutStat2Title: 'Exkluzívni partneri',
        aboutStat2Text: 'MIKROCHEM, ACROS, ThermoFisher',
        aboutStat3Title: 'Spoľahlivé dodávky',
        aboutStat3Text: 'stabilné dodacie lehoty',
        aboutHighlight1Title: 'PORTFÓLIO PRIPRAVENÉ PRE LABORATÓRIÁ',
        aboutHighlight1Text: 'Reagencie, prístroje a spotrebný materiál vybrané pre každodenné laboratórne procesy a regulované prostredie.',
        aboutHighlight2Title: 'KVALITA NA PRVOM MIESTE',
        aboutHighlight2Text: 'Audity, dokumentácia a dohľadateľnosť, ktoré udržia vašu prácu v súlade a spoľahlivú.',
        aboutHighlight3Title: 'ĽUDIA, KTORÝM MÔŽETE ZAVOLAŤ',
        aboutHighlight3Text: 'Priame poradenstvo, keď ho najviac potrebujete – od výberu po optimalizáciu procesu.',
        aboutPanelCardTitle: 'AKO PODPORUJEME VÁŠ WORKFLOW',
        aboutPanelCardItem1: 'Technické poradenstvo pri výbere metódy a produktov.',
        aboutPanelCardItem2: 'Rýchly prístup ku kritickým zásobám a špecialitám.',
        aboutPanelCardItem3: 'Jasná dokumentácia pre audity a compliance.',
        aboutPanelCardItem4: 'Personalizované plánovanie dodávok pre projekty.',

        mapTitle: 'KDE NÁS NÁJDETE',
        mapText: 'Navštívte nás na adrese Glejovka 18, Pezinok. Radi vám pomôžeme osobne aj s odborným poradenstvom.',
        
        // Contact page
        contactPageTitle: 'KONTAKTY',
        managementTitle: 'Vedenie spoločnosti',
        receptionTitle: 'Recepcia',
        salesTitle: 'Obchodné oddelenie',
        
        // Contact roles SK
        roleManagementBoard: 'konateľka; úhrady',
        roleReception: 'recepcia',
        roleSalesDirector: 'obchodný riaditeľ',
        roleProductManager: 'produktový manažér',
        roleSalesRep: 'obchodný zástupca – stredné Slovensko',
        roleOrdersLogisticsHead: 'objednávky, vedúca logistiky',
        roleOrdersLogistics: 'objednávky, logistika',
        roleProcurement: 'nákupca'
    },
    en: {
        // Navigation
        home: 'Home',
        about: 'About Us',
        certificates: 'Certificates',
        contact: 'Contact',
        
        // Hero section
        heroTitle: 'CHEMICAL INNOVATIONS FOR YOUR PROGRESS',
        heroSubtitle: 'Reliable chemical solutions, certified quality, and expert guidance for industry and labs.',
        
        // Features
        reliability: 'RELIABILITY',
        reliabilityText: 'In the dynamic world of industry and research, reliability is key. We partner with leaders in the distribution of high-quality chemicals for industrial and laboratory use.',
        
        expertise: 'EXPERT ADVICE AND SUPPORT',
        expertiseText: 'Our goal is not only to provide chemicals, but also to offer expert advice. Our team of experts understands your needs and delivers tailor-made solutions.',
        
        products: 'WIDE RANGE OF PRODUCTS',
        productsText: 'We are proud of our wide range of products — from basic chemicals to specialized compounds and eco-friendly solutions. We guarantee the quality of every delivery.',
        
        // Icon cards
        certifiedQuality: 'Certified Quality',
        certifiedQualityText: 'All products undergo rigorous quality testing and are certified according to international standards.',
        
        experience: 'Years of Experience',
        experienceText: 'Over 20 years of experience in the chemical industry. Trusted partner for hundreds of companies.',
        
        flexibility: 'Order Flexibility',
        flexibilityText: 'We adapt to your needs. Option of individual packaging and customization.',
        
        individualApproach: 'Individual Approach',
        individualApproachText: 'Each customer is unique to us. Personalized consultations and support in product selection.',
        
        expertAdvice: 'Expert Advice',
        expertAdviceText: 'Our team of chemists and experts is always ready to help with technical questions and solutions.',
        
        wideRange: 'Wide Range',
        wideRangeText: 'Extensive selection of chemical products and laboratory equipment from world manufacturers.',
        
        exclusiveDistributor: 'Exclusive Distributor',
        exclusiveDistributorText: 'Official partner of several premium brands in the chemical products sector.',
        
        // Footer
        information: 'INFORMATION',
        termsConditions: 'Terms and Conditions',
        privacyCookies: 'Data Protection and Cookies',
        complaintsProcedure: 'Complaint Procedure',
        withdrawalForm: 'Withdrawal Form',
        complaintForm: 'Complaint Form',
        
        quickLinks: 'QUICK LINKS',
        homeFooter: 'Home',
        aboutFooter: 'About Us',
        contactFooter: 'Contact',
        discounts: 'Discounts',
        
        contactInfo: 'CONTACT INFORMATION',
        companyName: 'STELACHEM spol. s r.o.',
        companyAddress: 'Karpatská nám. 10A 831 06 Bratislava',
        facturatecompanyAddress: 'Billing address: Karpatská nám. 10A<br>831 06 Bratislava',
        postalcompanyAddress: 'Postal address: Glejovka 18, P.O.Box 98<br>902 03 Pezinok',
        ncompanyAddress: 'Operating address: Glejovka 18<br>902 03 Pezinok',
        phone: '00421 903 481 012',
        email: 'stelachem@stelachem.sk',
        openingHours: 'OPENING HOURS',
        firmLabel: 'STELACHEM',
        warehouseLabel: 'WAREHOUSE',
        hoursCompanyWeekdays: 'Mon – Thu: 7:00 – 15:30',
        hoursCompanyFriday: 'Fri: 7:00 – 13:00',
        hoursWarehouseWeekdays: 'Mon – Thu: 8:30 – 11:30 | 12:00 – 14:30',
        hoursWarehouseFriday: 'Fri: 8:30 – 11:30 | 12:00 – 12:30',
        
        copyright: '© 2026 Stelachem.sk, All rights reserved.',
        
        // About page
        aboutPageTitle: 'ABOUT US',
        block1Title: 'EVERYTHING FOR A LABORATORY – UNDER ONE ROOF.',
        block1Text: 'From basic chemicals to cutting-edge instruments – we help laboratories across all industries ensure smooth and efficient operation. Whether you work in healthcare, pharmaceuticals, industry, education or research, you\'ll find everything you need with us.',
        
        block2Title: 'CHEMISTRY SPECIALISTS',
        block2Text: 'We are proud to be an exclusive distributor of the Slovak manufacturer MIKROCHEM, world leader ACROS Organics and ThermoScientific portfolio. Thanks to these partnerships, we can offer you quality and proven chemicals and laboratory products that are a guarantee of reliability.',
        
        block3Title: 'EXPERT ADVICE AS ADDED VALUE',
        block3Text: 'Our team of experienced specialists is ready to advise on the selection of the right solution even in the most challenging situations. We are here to make your laboratory work smoothly – safely and efficiently.',
        
        block4Title: 'QUALITY AND SAFETY FIRST',
        block4Text: 'Our activities are governed by the highest standards of quality and environmental management. We regularly undergo audits to guarantee you reliability and safety of our solutions.',

        // Certificates page
        certificatesPageTitle: 'CERTIFICATES',
        certificatesEyebrow: 'Certificates',
        certificatesTitle: 'QUALITY AND ENVIRONMENTAL CERTIFICATES',
        certificatesSubtitle: 'Click a certificate to open the PDF document.',
        certIso9001EnTitle: 'ISO 9001:2015 – EN',
        certIso9001EnText: 'Quality management system in English.',
        certIso9001SkTitle: 'ISO 9001:2015 – SK',
        certIso9001SkText: 'Quality management system in Slovak.',
        certIso14001EnTitle: 'ISO 14001:2015 – EN',
        certIso14001EnText: 'Environmental management system in English.',
        certIso14001SkTitle: 'ISO 14001:2015 – SK',
        certIso14001SkText: 'Environmental management system in Slovak.',

        // Signature section (home)
        signatureEyebrow: 'FOR LABS AND INDUSTRY',
        signatureTitle: 'MODERN CHEMISTRY, CONFIDENCE AT EVERY STEP',
        signatureSubtitle: 'We connect trusted manufacturers, precise logistics, and expert guidance so your lab delivers stable results with calm, reliable operations.',
        signatureCard1Title: 'RELIABILITY YOU CAN SEE IN THE DATA',
        signatureCard1Text: 'Every delivery is quality-checked and traceable from manufacturer to your bench.',
        signatureCard1Tag1: 'Traceability',
        signatureCard1Tag2: 'Stable batches',
        signatureCard2Title: 'EXPERT GUIDANCE WITH A CLEAR OUTCOME',
        signatureCard2Text: 'We help you choose the right chemicals, set the process, and find a solution that saves time and budget.',
        signatureCard2Tag1: 'Consulting',
        signatureCard2Tag2: 'Tailored solutions',
        signatureCard3Title: 'WIDE ASSORTMENT FOR THE FULL WORKFLOW',
        signatureCard3Text: 'From reagents and specialties to instruments and consumables. Everything ready for an efficient lab cycle.',
        signatureCard3Tag1: 'Complete portfolio',
        signatureCard3Tag2: 'Fast availability',
        signatureCard4Title: 'EXCLUSIVE DISTRIBUTOR FOR MIKROCHEM',
        signatureCard4Text: 'We deliver original Mikrochem products with full documentation, stable batches, and fast availability.',
        signatureCard4Tag1: 'MIKROCHEM',
        signatureCard4Tag2: 'Official partner',
        signatureMetric1Title: 'CERTIFIED QUALITY',
        signatureMetric1Text: 'Validated standards',
        signatureMetric2Title: 'INDIVIDUAL APPROACH',
        signatureMetric2Text: 'Solutions that fit you',
        signatureMetric3Title: 'YEARS OF EXPERIENCE',
        signatureMetric3Text: 'Stable partner for labs',

        heroPrevLabel: 'Previous',
        heroNextLabel: 'Next',

        heroSlides: [
            {
                image: 'assets/images/chemia.jpg',
                title: 'Chemicals',
                text: 'Essential and specialized chemicals for production, research, and analysis – from bulk reagents to high-purity products.'
            },
            {
                image: 'assets/images/spotrebnymaterial.avif',
                title: 'Consumables',
                text: 'Gloves, filtration materials, cleaning agents, and daily lab consumables you can rely on.'
            },
            {
                image: 'assets/images/laboratornepistroje.jpg',
                title: 'Laboratory instruments',
                text: 'Precision measurement and modern instruments that elevate analysis, QA, and research.'
            }
        ],

        // About split section
        aboutEyebrow: 'About Stelachem',
        aboutTitle: 'PRECISION CHEMISTRY WITH HUMAN SUPPORT',
        aboutIntro: 'We combine trusted manufacturers, safe handling, and hands-on guidance so your lab runs smoothly and delivers consistent results. Whether you work in healthcare, pharma, industry, or research, we help you stay focused on the science.',
        aboutStat1Title: '20+ years',
        aboutStat1Text: 'industry practice',
        aboutStat2Title: 'Exclusive partners',
        aboutStat2Text: 'MIKROCHEM, ACROS, ThermoFisher',
        aboutStat3Title: 'Reliable delivery',
        aboutStat3Text: 'stable delivery times',
        aboutHighlight1Title: 'LAB-READY PORTFOLIO',
        aboutHighlight1Text: 'Reagents, instruments, and consumables selected for daily lab workflows and regulated environments.',
        aboutHighlight2Title: 'QUALITY-FIRST PROCESS',
        aboutHighlight2Text: 'Audits, documentation, and traceability that keep your work compliant and dependable.',
        aboutHighlight3Title: 'PEOPLE YOU CAN CALL',
        aboutHighlight3Text: 'Direct advice when you need it most, from selection to process optimization.',
        aboutPanelCardTitle: 'HOW WE SUPPORT YOUR WORKFLOW',
        aboutPanelCardItem1: 'Technical guidance for method and product selection.',
        aboutPanelCardItem2: 'Fast access to critical stock and specialty compounds.',
        aboutPanelCardItem3: 'Clear documentation for audits and compliance.',
        aboutPanelCardItem4: 'Personalized supply planning for ongoing projects.',

        mapTitle: 'WHERE TO FIND US',
        mapText: 'Visit us at Glejovka 18, Pezinok. We are happy to help in person with technical guidance.',
        
        // Contact page
        contactPageTitle: 'CONTACTS',
        managementTitle: 'Company Management',
        receptionTitle: 'Reception',
        salesTitle: 'Sales Department',
        
        // Contact roles EN
        roleManagementBoard: 'Managing Director; Finance',
        roleReception: 'Reception',
        roleSalesDirector: 'Sales Director',
        roleProductManager: 'Product Manager',
        roleSalesRep: 'Sales Representative – Central Slovakia',
        roleOrdersLogisticsHead: 'Orders, Logistics Manager',
        roleOrdersLogistics: 'Orders, Logistics',
        roleProcurement: 'Procurement'
    }
};

// Get current language from localStorage or default to Slovak
function getCurrentLanguage() {
    return localStorage.getItem('lang') || 'sk';
}

// Set language
function setLanguage(lang) {
    localStorage.setItem('lang', lang);
    updatePageLanguage(lang);
    updateLanguageButtons(lang);
    document.dispatchEvent(new CustomEvent('languageChange', { detail: { lang } }));
}

// Update all translatable elements on the page
function updatePageLanguage(lang) {
    const t = translations[lang];
    
    // Update nav links
    const htmlKeys = new Set([
        'facturatecompanyAddress',
        'postalcompanyAddress',
        'ncompanyAddress'
    ]);

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            if (htmlKeys.has(key)) {
                el.innerHTML = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const attr = el.getAttribute('data-i18n-attr');
        if (t[key] && attr) {
            el.setAttribute(attr, t[key]);
        }
    });

    document.querySelectorAll('.lang-block[data-lang]').forEach(el => {
        const isActive = el.getAttribute('data-lang') === lang;
        el.hidden = !isActive;
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Re-apply active link styling after translation
    setActiveNavLink();
}

// Set active nav link based on current page
function setActiveNavLink() {
    const links = document.querySelectorAll('.navbar nav a');
    const path = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === path || link.href === window.location.href) {
            link.classList.add('active');
        }
    });
}

// Update language button states
function updateLanguageButtons(lang) {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    const currentLang = getCurrentLanguage();
    updatePageLanguage(currentLang);
    updateLanguageButtons(currentLang);
    setActiveNavLink();

    // Add click handlers to language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.target.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
});
