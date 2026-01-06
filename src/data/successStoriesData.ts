export interface SuccessStory {
    id: string;
    farmer: {
        name: string;
        nameBM: string;
        age: number;
        location: string;
        locationBM: string;
        farmSize: number;
        cropType: string;
        cropTypeBM: string;
        yearsExperience: number;
    };
    duration: string;
    durationBM: string;
    results: {
        costReduction: { percentage: number; amount: number };
        emissionsReduction: { percentage: number; tonnes: number };
        creditsEarned: { count: number; value: number };
        additionalBenefits: string[];
        additionalBenefitsBM: string[];
    };
    testimonial: {
        quoteEN: string;
        quoteBM: string;
    };
    caseStudy: {
        backgroundEN: string;
        backgroundBM: string;
        challengeEN: string;
        challengeBM: string;
        solutionEN: string;
        solutionBM: string;
    };
    photoUrl: string;
}

export const successStories: SuccessStory[] = [
    {
        id: 'ahmad-perak',
        farmer: {
            name: 'Ahmad bin Hassan',
            nameBM: 'Encik Ahmad bin Hassan',
            age: 52,
            location: 'Perak, Malaysia',
            locationBM: 'Perak, Malaysia',
            farmSize: 25,
            cropType: 'Palm Oil',
            cropTypeBM: 'Kelapa Sawit',
            yearsExperience: 28,
        },
        duration: '8 months',
        durationBM: '8 bulan',
        results: {
            costReduction: { percentage: 23, amount: 7200 },
            emissionsReduction: { percentage: 18, tonnes: 8.5 },
            creditsEarned: { count: 8, value: 360 },
            additionalBenefits: ['MSPO Certified', 'Better palm oil prices'],
            additionalBenefitsBM: ['Sijil MSPO', 'Harga kelapa sawit lebih baik'],
        },
        testimonial: {
            quoteEN: "Jejakarbon showed me I was using too much fertilizer. Now my costs are lower, and I got MSPO certification which helped me get better prices for my palm oil.",
            quoteBM: "Jejakarbon tunjukkan saya guna terlalu banyak baja. Sekarang kos saya lebih rendah, dan saya dapat sijil MSPO yang membantu saya dapat harga lebih baik untuk kelapa sawit.",
        },
        caseStudy: {
            backgroundEN: "Ahmad has been farming palm oil for nearly 30 years, inheriting the land from his father. As a traditional farmer, he relied on conventional methods passed down through generations.",
            backgroundBM: "Ahmad telah bertani kelapa sawit hampir 30 tahun, mewarisi tanah daripada ayahandanya. Sebagai petani tradisional, beliau bergantung kepada kaedah konvensional yang diwarisi turun-temurun.",
            challengeEN: "Rising fertilizer costs were eating into profits, and without MSPO certification, Ahmad couldn't access premium markets that pay 10-15% more for sustainable palm oil.",
            challengeBM: "Kos baja yang meningkat memakan keuntungan, dan tanpa sijil MSPO, Ahmad tidak dapat mengakses pasaran premium yang membayar 10-15% lebih untuk kelapa sawit mampan.",
            solutionEN: "Using Jejakarbon's calculator, Ahmad discovered he was over-fertilizing by 30%. The AI recommendations helped him optimize application timing and reduce waste. The compliance tracker guided him through MSPO certification.",
            solutionBM: "Menggunakan kalkulator Jejakarbon, Ahmad mendapati beliau membaja berlebihan sebanyak 30%. Cadangan AI membantu beliau mengoptimumkan masa penggunaan dan mengurangkan pembaziran. Penjejak pematuhan membimbing beliau melalui pensijilan MSPO.",
        },
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    },
    {
        id: 'siti-johor',
        farmer: {
            name: 'Siti Aminah binti Ibrahim',
            nameBM: 'Puan Siti Aminah binti Ibrahim',
            age: 38,
            location: 'Johor, Malaysia',
            locationBM: 'Johor, Malaysia',
            farmSize: 15,
            cropType: 'Rice',
            cropTypeBM: 'Padi',
            yearsExperience: 12,
        },
        duration: '6 months',
        durationBM: '6 bulan',
        results: {
            costReduction: { percentage: 31, amount: 4800 },
            emissionsReduction: { percentage: 15, tonnes: 6.2 },
            creditsEarned: { count: 6, value: 270 },
            additionalBenefits: ['Shared with 12 cooperative members', 'Fuel optimization'],
            additionalBenefitsBM: ['Dikongsi dengan 12 ahli koperasi', 'Pengoptimuman bahan api'],
        },
        testimonial: {
            quoteEN: "The AI told me how to plan my transport better. I save on fuel, and now my whole cooperative is using Jejakarbon. Together we're making bigger impact.",
            quoteBM: "AI beritahu saya cara merancang pengangkutan dengan lebih baik. Saya jimat bahan api, dan sekarang seluruh koperasi saya menggunakan Jejakarbon. Bersama kita membuat impak lebih besar.",
        },
        caseStudy: {
            backgroundEN: "Siti is a second-generation rice farmer and leader of her local cooperative with 45 members. She's known for being open to new technology and methods.",
            backgroundBM: "Siti adalah petani padi generasi kedua dan ketua koperasi tempatannya dengan 45 ahli. Beliau terkenal kerana terbuka kepada teknologi dan kaedah baharu.",
            challengeEN: "Low profit margins in rice farming made it difficult to invest in improvements. Rising fuel costs for tractors and transport were a major concern.",
            challengeBM: "Margin keuntungan rendah dalam pertanian padi menyukarkan pelaburan dalam penambahbaikan. Kos bahan api yang meningkat untuk traktor dan pengangkutan menjadi kebimbangan utama.",
            solutionEN: "Jejakarbon's route optimization recommendations helped Siti reduce unnecessary trips. She shared the app with cooperative members, creating collective impact.",
            solutionBM: "Cadangan pengoptimuman laluan Jejakarbon membantu Siti mengurangkan perjalanan yang tidak perlu. Beliau berkongsi aplikasi dengan ahli koperasi, mencipta impak kolektif.",
        },
        photoUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=face',
    },
    {
        id: 'raj-kedah',
        farmer: {
            name: 'Raj Kumar a/l Selvam',
            nameBM: 'Encik Raj Kumar a/l Selvam',
            age: 29,
            location: 'Kedah, Malaysia',
            locationBM: 'Kedah, Malaysia',
            farmSize: 8,
            cropType: 'Vegetables',
            cropTypeBM: 'Sayur-sayuran',
            yearsExperience: 5,
        },
        duration: '4 months',
        durationBM: '4 bulan',
        results: {
            costReduction: { percentage: 19, amount: 3400 },
            emissionsReduction: { percentage: 22, tonnes: 4.1 },
            creditsEarned: { count: 4, value: 180 },
            additionalBenefits: ['Sustainability badge', 'Increased farm reputation'],
            additionalBenefitsBM: ['Lencana kemampanan', 'Reputasi ladang meningkat'],
        },
        testimonial: {
            quoteEN: "Young farmers like me care about climate change. Jejakarbon helps me run a modern, sustainable farm while honoring my father's legacy.",
            quoteBM: "Petani muda seperti saya mengambil berat tentang perubahan iklim. Jejakarbon membantu saya menjalankan ladang moden dan mampan sambil menghormati warisan ayah saya.",
        },
        caseStudy: {
            backgroundEN: "Raj took over his family's vegetable farm after completing his agriculture degree. He wanted to modernize operations while maintaining the family tradition.",
            backgroundBM: "Raj mengambil alih ladang sayur keluarganya selepas menamatkan ijazah pertaniannya. Beliau mahu memodenkan operasi sambil mengekalkan tradisi keluarga.",
            challengeEN: "As a young farmer, Raj faced skepticism from traditional farmers. He needed to prove that sustainable practices could also be profitable.",
            challengeBM: "Sebagai petani muda, Raj menghadapi keraguan daripada petani tradisional. Beliau perlu membuktikan bahawa amalan mampan juga boleh menguntungkan.",
            solutionEN: "Jejakarbon provided data-driven evidence of his sustainability efforts. The carbon credits gave him additional income, and the dashboard helped him track progress.",
            solutionBM: "Jejakarbon menyediakan bukti berasaskan data usaha kemampanannya. Kredit karbon memberinya pendapatan tambahan, dan papan pemuka membantu beliau menjejak kemajuan.",
        },
        photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face',
    },
];
