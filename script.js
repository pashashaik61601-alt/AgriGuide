// Works seamlessly whether served by Express (http://localhost:5000) or opened directly via file:// / Live Server
const API_BASE_URL =
    window.location.protocol === "http:" || window.location.protocol === "https:"
        ? window.location.port === "5000"
            ? ""
            : "http://localhost:5000"
        : "http://localhost:5000";

const I18N = {
    en: {
        brandSub: "Sell Smart, Not Fast",
        navHome: "Home",
        navFruits: "Fruits",
        navVegetables: "Vegetables",
        navSpices: "Spices",
        navAbout: "About",
        sectionsTagline: "EXPLORE BY CATEGORY",
        sectionsTitle: "Browse Fruits, Vegetables & Spices",
        sectionsSubtitle: "Select any section to explore every crop with photos, average mandi prices, and storage tips — then sell smart.",
        catFruitsTitle: "🍎 Fruits",
        catFruitsDesc: "Mango, Banana, Pomegranate, Guava, Papaya, Grapes, Sweet Lime & Orange.",
        viewAllFruits: "View All Fruits →",
        catVegetablesTitle: "🥕 Vegetables",
        catVegetablesDesc: "Tomato, Onion, Potato, Brinjal, Okra, Cabbage, Cauliflower, Chilli, Carrot & more.",
        viewAllVegetables: "View All Vegetables →",
        catSpicesTitle: "🌶️ Spices & Condiments",
        catSpicesDesc: "Dry Red Chilli, Turmeric, Ginger, Coriander Seed, Cumin & Black Pepper.",
        viewAllSpices: "View All Spices →",
        countFruits: "{n} Fruits",
        countVegetables: "{n} Vegetables",
        countSpices: "{n} Spices",
        sellBannerTag: "DIRECT MANDI PROFIT COMPARISON",
        sellBannerTitle: "Ready to Sell Your Harvest?",
        sellBannerDesc: "Enter your crop, quantity, and location to rank your 10 nearest mandis by real take-home profit.",
        sellBannerBtn: "Start Selling Comparison →",
        fruitsBadge: "FRESH INDIAN FRUITS SECTION",
        fruitsPageTitle: "🍎 Fresh Fruits Market",
        fruitsPageSubtitle: "Explore all fruits with base mandi prices, shelf-life ratings, and safe storage advice. Pick any fruit to compare nearby mandis and sell smart.",
        vegetablesBadge: "FARM-FRESH VEGETABLES SECTION",
        vegetablesPageTitle: "🥕 Farm Vegetables Market",
        vegetablesPageSubtitle: "Browse every vegetable with base mandi prices, spoilage sensitivity, and storage tips. Click any vegetable to find the highest-profit mandi.",
        spicesBadge: "INDIAN SPICES & CONDIMENTS SECTION",
        spicesPageTitle: "🌶️ Spices & Condiments Market",
        spicesPageSubtitle: "High-value Indian spices with long shelf life and strong mandi premiums. Compare base prices, dry storage guidance, and launch profit comparisons instantly.",
        statItems: "Total Crops",
        statAvgPrice: "Avg. Base Price",
        statMaxStorage: "Max Shelf Life",
        goToSellBtn: "Sell Your Produce →",
        switchFruitsBtn: "Explore Fruits →",
        switchVegetablesBtn: "Explore Vegetables →",
        switchSpicesBtn: "Explore Spices →",
        phFruitsSearch: "Search fruits (e.g., Mango, మామిడి, Banana...)",
        phVegetablesSearch: "Search vegetables (e.g., Tomato, టమాటా, Onion...)",
        phSpicesSearch: "Search spices (e.g., Turmeric, పసుపు, Chilli...)",
        filterAll: "All",
        filterHighPerish: "High Perish",
        filterMedPerish: "Medium Perish",
        filterLowPerish: "Low Perish",
        sortDefault: "Sort: Default",
        sortPriceAsc: "Price: Low → High",
        sortPriceDesc: "Price: High → Low",
        sortStorageDesc: "Shelf Life: Longest",
        noCategoryMatch: "No items match your search or filter.",
        basePriceLbl: "Base Price",
        qualityRangeLbl: "High / Low",
        shelfLifeLbl: "Safe Storage",
        daysUnit: "days",
        perishHigh: "High Perish",
        perishMedium: "Medium Perish",
        perishLow: "Low Perish",
        sellThisCrop: "Sell & Compare Mandis →",
        browseBeforeSell: "Browse produce:",
        quickFruitsPill: "🍎 Fruits",
        quickVegetablesPill: "🥕 Vegetables",
        quickSpicesPill: "🌶️ Spices",
        sellingBadge: "🌾 DIRECT MANDI SELLING ASSISTANT",
        heroTagline: "SELL SMART, NOT FAST • AI MANDI ADVISOR",
        heroTitle: "Welcome to AgriGuide",
        heroDesc: "Compare nearby mandis across India by real take-home profit — not just headline price. Covers 56 Indian crops, all 28 Indian States, and an AI advisor in English & Telugu.",
        getStarted: "Get Started →",
        learnMore: "How It Works",
        feat1Title: "56 Indian Crops",
        feat1Desc: "Cereals, millets, pulses, oilseeds, vegetables, fruits, spices & cash crops.",
        feat2Title: "28 States, Districts & Mandals",
        feat2Desc: "All 28 Indian States, 33 TS districts (incl. Kamareddy's 25 mandals) & 28 AP districts.",
        feat3Title: "English & Telugu AI",
        feat3Desc: "Ask follow-up questions in English, తెలుగు, or Tanglish.",
        aboutTitle: "About AgriGuide",
        aboutSubtitle: "Helping Indian farmers maximize take-home profit with transparent data.",
        step1Title: "Enter Harvest & Location",
        step1Desc: "Choose from 56 Indian crops, select your State, District & Mandal, quality grade, quantity (KG), and safe storage days.",
        step2Title: "Deterministic Profit Engine",
        step2Desc: "Evaluates your 10 nearest regional APMC mandis across 46 major hubs — deducting transport, storage, spoilage, and market fees on the server.",
        step3Title: "Grounded AI Mandi Advisor",
        step3Desc: "Our Gemini-powered assistant explains recommendations strictly using project figures in simple English or Telugu — never inventing prices.",
        aboutDisclaimer: "⚠️ Hackathon Note: Current mandi prices, distances, and logistics rates are simulated demonstration data across India (with deep Telangana & AP coverage) — architected for easy connection to live Agmarknet / eNAM APIs.",
        backHome: "← Back to Home",
        formTitle: "🌾 Enter Your Crop Details",
        formSubtitle: "Compare the nearest mandis for your crop & location across India",
        lblFarmer: "Farmer Name",
        phFarmer: "Enter your name",
        lblCrop: "Crop Name (All 56 Indian Crops)",
        phCropSearch: "Search crops (e.g., Turmeric, పసుపు, Cotton...)",
        optSelectCrop: "Select Crop",
        noCropMatch: "No matching crop found",
        cropHint: "Click the dropdown to view and search all 56 Indian crops.",
        cropRequiredError: "Please select a crop from the dropdown before comparing markets.",
        selectedCropPrefix: "Selected:",
        lblQty: "Quantity (KG)",
        phQty: "e.g., 1000",
        lblQuality: "Crop Quality",
        optSelectQuality: "Select Quality",
        qualHigh: "High (Premium)",
        qualMedium: "Medium (Standard)",
        qualLow: "Low (Grade B/C)",
        lblState: "State",
        optSelectState: "Select State",
        phStateSearch: "Search Indian State...",
        noStateMatch: "No matching state found",
        stateRequiredError: "Please select an Indian State from the dropdown.",
        statesGroup: "Indian States",
        utsGroup: "Union Territories",
        lblDistrict: "District",
        optSelectDistrict: "Select State first",
        optSelectDistrictReady: "Select District",
        phDistrictSearch: "Search District...",
        noDistrictMatch: "No matching district found",
        districtRequiredError: "Please select a District from the dropdown.",
        lblMandal: "Mandal / Tehsil / Village",
        optSelectMandalFirst: "Select District first",
        optSelectMandalReady: "Select Mandal / Tehsil",
        phMandalSearch: "Search Mandal / Tehsil...",
        noMandalMatch: "No matching mandal or tehsil found",
        mandalRequiredError: "Please select a Mandal / Tehsil from the dropdown.",
        mandalCountHint: "{n} mandals / tehsils available for {d}. Select one to compare nearby markets.",
        locationHint: "Select your Indian State, then District, then Mandal / Tehsil to compare nearby markets.",
        lblStorage: "Storage Capacity (Days)",
        phStorage: "0 if selling today",
        storageHint: "How many days can you safely hold the crop before selling?",
        findBestMarket: "Find Best Market →",
        calculating: "Comparing Mandis...",
        resultsTitle: "📊 Market Comparison",
        resultsSubtitle: "Top 10 nearest mandis ranked by actual net profit after transport, storage, spoilage & mandi fees.",
        editDetails: "← Edit Crop Details",
        rankedMandisTitle: "Nearest Regional Mandis Ranked by Net Profit (Sell Today)",
        simulatedBadge: "Simulated Demo Data",
        disclaimerText: "Note: Prices, road distances (when estimated), and logistics rates are simulated demonstration data across Indian APMC hubs — not live Agmarknet/eNAM prices. Verify today's yard rate before dispatch.",
        advisorTitle: "🤖 AI Mandi Advisor",
        advisorSubtitle: "Grounded in your exact project calculations",
        getAiRec: "✨ Get AI Recommendation",
        thinking: "Advisor is thinking...",
        quickAskLabel: "Quick questions:",
        chatPlaceholder: "Ask in English, తెలుగు, or Tanglish...",
        sendBtn: "Send",
        footerText: "© 2026 AgriGuide — Sell Smart, Not Fast | Smart Agricultural Market Assistant",
        chatEmpty: "Click \"Get AI Recommendation\" or ask a question below about prices, mandis, transport, storage, spoilage, or when to sell.",
        showAll: "Show all {n} regional mandis ↓",
        showTop: "Show top 4 mandis ↑",
        timingHeading: "⏰ Sell Now vs. Wait Analysis",
        waitPill: "Consider Waiting {d} Day(s)",
        sellNowPill: "Best to Sell Today",
        dayToday: "Today (Day 0)",
        dayLabel: "Day {d}",
        sumFarmer: "Farmer",
        sumCrop: "Crop",
        sumQty: "Quantity",
        sumQuality: "Quality",
        sumLocation: "Mandal / District / State",
        sumStorage: "Storage",
        sumDays: "days",
        insBestProfit: "🏆 Best Net Profit Today",
        insTiming: "⏰ Optimal Selling Time",
        insTimingNow: "Sell Today",
        insTimingWait: "Wait {d} day(s)",
        insTradeoff: "📍 Price vs. Distance",
        badgeBest: "Best Net Profit",
        badgeClosest: "Closest",
        badgeHighestPrice: "Highest Price",
        netProfit: "Net Profit",
        grossRev: "Gross Revenue",
        priceKg: "Adjusted Price",
        transport: "Transport",
        storageCost: "Storage",
        spoilage: "Spoilage Loss",
        marketFees: "Mandi & Loading Fees",
        totalExp: "Total Costs",
        effPrice: "Effective ₹/kg",
        estDist: "approx. distance",
        geminiBadge: "Gemini AI",
        fallbackBadge: "Data Summary",
        readyBadge: "Ready",
        quickPrompts: [
            "Compare the top 2 mandis for me",
            "Explain transport, storage and spoilage costs",
            "Should I sell today or wait?",
            "ఈ పంటను ఏ మండిలో అమ్మడం మంచిది?"
        ]
    },
    te: {
        brandSub: "తెలివిగా అమ్మండి, త్వరగా కాదు",
        navHome: "హోమ్",
        navFruits: "పండ్లు",
        navVegetables: "కూరగాయలు",
        navSpices: "మసాలాలు",
        navAbout: "గురించి",
        sectionsTagline: "విభాగం వారీగా చూడండి",
        sectionsTitle: "పండ్లు, కూరగాయలు & సుగంధ ద్రవ్యాలు",
        sectionsSubtitle: "ప్రతి విభాగాన్ని ఎంచుకుని ఫోటోలు, సగటు మండి ధరలు మరియు నిల్వ సలహాలతో అన్ని పంటలను చూడండి — తెలివిగా అమ్మండి.",
        catFruitsTitle: "🍎 పండ్లు",
        catFruitsDesc: "మామిడి, అరటిపండు, దానిమ్మ, జామ, బొప్పాయి, ద్రాక్ష, బత్తాయి & నారింజ.",
        viewAllFruits: "అన్ని పండ్లు చూడండి →",
        catVegetablesTitle: "🥕 కూరగాయలు",
        catVegetablesDesc: "టమాటా, ఉల్లిపాయ, బంగాళదుంప, వంకాయ, బెండకాయ, క్యాబేజీ, కాలీఫ్లవర్, క్యారెట్ & మరిన్ని.",
        viewAllVegetables: "అన్ని కూరగాయలు చూడండి →",
        catSpicesTitle: "🌶️ సుగంధ ద్రవ్యాలు",
        catSpicesDesc: "ఎండు మిర్చి, పసుపు, అల్లం, ధనియాలు, జీలకర్ర & మిరియాలు.",
        viewAllSpices: "అన్ని మసాలాలు చూడండి →",
        countFruits: "{n} పండ్లు",
        countVegetables: "{n} కూరగాయలు",
        countSpices: "{n} మసాలాలు",
        sellBannerTag: "నేరుగా మండి లాభాల పోలిక",
        sellBannerTitle: "మీ పంటను అమ్మడానికి సిద్ధమా?",
        sellBannerDesc: "మీ పంట, పరిమాణం మరియు ప్రాంతం నమోదు చేసి సమీప 10 మండీలలో అత్యధిక నికర లాభం పొందండి.",
        sellBannerBtn: "అమ్మకాల పోలిక ప్రారంభించండి →",
        fruitsBadge: "తాజా భారతీయ పండ్ల విభాగం",
        fruitsPageTitle: "🍎 తాజా పండ్ల మార్కెట్",
        fruitsPageSubtitle: "ప్రాథమిక మండి ధరలు, నిల్వ సమయం మరియు జాగ్రత్తలతో అన్ని పండ్లను చూడండి. సమీప మండీలను పోల్చడానికి ఏదైనా పండును ఎంచుకోండి.",
        vegetablesBadge: "తాజా కూరగాయల విభాగం",
        vegetablesPageTitle: "🥕 కూరగాయల మార్కెట్",
        vegetablesPageSubtitle: "ధరలు, పాడయ్యే వేగం మరియు నిల్వ సూచనలతో అన్ని కూరగాయలను చూడండి. ఎక్కువ లాభం ఇచ్చే మండిని ఎంచుకోండి.",
        spicesBadge: "భారతీయ సుగంధ ద్రవ్యాల విభాగం",
        spicesPageTitle: "🌶️ సుగంధ ద్రవ్యాల మార్కెట్",
        spicesPageSubtitle: "ఎక్కువ నిల్వ సామర్థ్యం మరియు మంచి ధర పలికే భారతీయ మసాలాలు. ధరలు మరియు నిల్వ సమాచారం చూసి వెంటనే మండీలను పోల్చండి.",
        statItems: "మొత్తం పంటలు",
        statAvgPrice: "సగటు ధర",
        statMaxStorage: "గరిష్ట నిల్వ",
        goToSellBtn: "పంట అమ్మండి →",
        switchFruitsBtn: "పండ్లు చూడండి →",
        switchVegetablesBtn: "కూరగాయలు చూడండి →",
        switchSpicesBtn: "మసాలాలు చూడండి →",
        phFruitsSearch: "పండ్లు వెతకండి (ఉదా: మామిడి, Mango, అరటి...)",
        phVegetablesSearch: "కూరగాయలు వెతకండి (ఉదా: టమాటా, Tomato, ఉల్లి...)",
        phSpicesSearch: "మసాలాలు వెతకండి (ఉదా: పసుపు, Turmeric, మిర్చి...)",
        filterAll: "అన్నీ",
        filterHighPerish: "త్వరగా పాడయ్యేవి",
        filterMedPerish: "మధ్యస్థ నిల్వ",
        filterLowPerish: "ఎక్కువ నిల్వ",
        sortDefault: "వరుస: సాధారణం",
        sortPriceAsc: "ధర: తక్కువ → ఎక్కువ",
        sortPriceDesc: "ధర: ఎక్కువ → తక్కువ",
        sortStorageDesc: "నిల్వ రోజులు: ఎక్కువ",
        noCategoryMatch: "సరిపోయే పంటలు కనుగొనబడలేదు.",
        basePriceLbl: "ప్రాథమిక ధర",
        qualityRangeLbl: "ఉత్తమ / సాధారణ",
        shelfLifeLbl: "సురక్షిత నిల్వ",
        daysUnit: "రోజులు",
        perishHigh: "త్వరగా పాడవుతుంది",
        perishMedium: "మధ్యస్థ నిల్వ",
        perishLow: "ఎక్కువ నిల్వ",
        sellThisCrop: "అమ్మండి & పోల్చండి →",
        browseBeforeSell: "పంటలు చూడండి:",
        quickFruitsPill: "🍎 పండ్లు",
        quickVegetablesPill: "🥕 కూరగాయలు",
        quickSpicesPill: "🌶️ మసాలాలు",
        sellingBadge: "🌾 నేరుగా మండి అమ్మకపు సహాయకుడు",
        heroTagline: "తెలివిగా అమ్మండి • AI మండి సలహాదారు",
        heroTitle: "AgriGuide కు స్వాగతం",
        heroDesc: "భారతదేశంలోని 56 పంటలు, 28 రాష్ట్రాలలో రవాణా, నిల్వ, పాడయ్యే నష్టం మరియు మార్కెట్ రుసుములు తీసివేసి నికర లాభం ఎక్కువ వచ్చే మండిని ఎంచుకోండి.",
        getStarted: "ప్రారంభించండి →",
        learnMore: "ఎలా పనిచేస్తుంది",
        feat1Title: "56 భారతీయ పంటలు",
        feat1Desc: "ధాన్యాలు, చిరుధాన్యాలు, పప్పులు, నూనె గింజలు, కూరగాయలు, పండ్లు, మసాలాలు & వాణిజ్య పంటలు.",
        feat2Title: "28 రాష్ట్రాలు, జిల్లాలు & మండలాలు",
        feat2Desc: "అన్ని 28 భారతీయ రాష్ట్రాలు, 33 తెలంగాణ జిల్లాలు (కామారెడ్డి 25 మండలాలతో సహా) & 28 ఏపీ జిల్లాలు.",
        feat3Title: "తెలుగు & ఇంగ్లీష్ AI",
        feat3Desc: "తెలుగు, ఇంగ్లీష్ లేదా Tanglish లో ప్రశ్నలు అడగండి.",
        aboutTitle: "AgriGuide గురించి",
        aboutSubtitle: "పారదర్శక డేటాతో రైతులకు ఎక్కువ నికర లాభం అందించే సహాయకుడు.",
        step1Title: "పంట & ప్రాంతం వివరాలు",
        step1Desc: "56 పంటలలో మీ పంటను, రాష్ట్రం, జిల్లా & మండలాన్ని ఎంచుకోండి, నాణ్యత, పరిమాణం (KG) మరియు నిల్వ రోజులను నమోదు చేయండి.",
        step2Title: "ఖచ్చితమైన లాభాల గణన",
        step2Desc: "మీకు సమీపంలోని 10 మండీలను రవాణా, నిల్వ, పాడయ్యే నష్టం మరియు మండి రుసుములతో పోల్చి లెక్కిస్తుంది.",
        step3Title: "డేటా ఆధారిత AI మండి సలహాదారు",
        step3Desc: "Gemini AI ప్రాజెక్ట్ లెక్కల ఆధారంగా మాత్రమే తెలుగు లేదా ఇంగ్లీష్‌లో సరళమైన సలహాలను ఇస్తుంది.",
        aboutDisclaimer: "⚠️ గమనిక: ప్రస్తుత మండి ధరలు, దూరాలు మరియు ఖర్చులు డెమోగా రూపొందించిన అంచనా డేటా (simulated data) మాత్రమే — లైవ్ Agmarknet / eNAM ధరలు కావు.",
        backHome: "← హోమ్‌కు తిరిగి",
        formTitle: "🌾 మీ పంట వివరాలు నమోదు చేయండి",
        formSubtitle: "మీ ప్రాంతానికి సమీప మండీలను పోల్చడానికి వివరాలు ఇవ్వండి",
        lblFarmer: "రైతు పేరు",
        phFarmer: "మీ పేరు నమోదు చేయండి",
        lblCrop: "పంట పేరు (మొత్తం 56 భారతీయ పంటలు)",
        phCropSearch: "పంటను వెతకండి (ఉదా: పసుపు, Turmeric, పత్తి...)",
        optSelectCrop: "పంటను ఎంచుకోండి",
        noCropMatch: "సరిపోయే పంట కనుగొనబడలేదు",
        cropHint: "మొత్తం 56 భారతీయ పంటలను చూడటానికి మరియు వెతకడానికి డ్రాప్‌డౌన్‌ను క్లిక్ చేయండి.",
        cropRequiredError: "మండీలను పోల్చే ముందు డ్రాప్‌డౌన్ నుండి ఒక పంటను ఎంచుకోండి.",
        selectedCropPrefix: "ఎంచుకున్న పంట:",
        lblQty: "పరిమాణం (KG)",
        phQty: "ఉదా: 1000",
        lblQuality: "పంట నాణ్యత",
        optSelectQuality: "నాణ్యతను ఎంచుకోండి",
        qualHigh: "ఉత్తమ (High)",
        qualMedium: "మధ్యస్థ (Medium)",
        qualLow: "సాధారణ (Low)",
        lblState: "రాష్ట్రం",
        optSelectState: "రాష్ట్రాన్ని ఎంచుకోండి",
        phStateSearch: "రాష్ట్రం వెతకండి...",
        noStateMatch: "సరిపోయే రాష్ట్రం కనుగొనబడలేదు",
        stateRequiredError: "దయచేసి డ్రాప్‌డౌన్ నుండి రాష్ట్రాన్ని ఎంచుకోండి.",
        statesGroup: "భారతీయ రాష్ట్రాలు",
        utsGroup: "కేంద్రపాలిత ప్రాంతాలు",
        lblDistrict: "జిల్లా",
        optSelectDistrict: "ముందు రాష్ట్రాన్ని ఎంచుకోండి",
        optSelectDistrictReady: "జిల్లాను ఎంచుకోండి",
        phDistrictSearch: "జిల్లాను వెతకండి...",
        noDistrictMatch: "సరిపోయే జిల్లా కనుగొనబడలేదు",
        districtRequiredError: "దయచేసి డ్రాప్‌డౌన్ నుండి జిల్లాను ఎంచుకోండి.",
        lblMandal: "మండలం / తహసీల్ / గ్రామం",
        optSelectMandalFirst: "ముందు జిల్లాను ఎంచుకోండి",
        optSelectMandalReady: "మండలం / తహసీల్ ఎంచుకోండి",
        phMandalSearch: "మండలం / తహసీల్ వెతకండి...",
        noMandalMatch: "సరిపోయే మండలం లేదా తహసీల్ కనుగొనబడలేదు",
        mandalRequiredError: "దయచేసి డ్రాప్‌డౌన్ నుండి మండలం / తహసీల్ ఎంచుకోండి.",
        mandalCountHint: "{d} జిల్లాలో {n} మండలాలు / తహసీళ్లు ఉన్నాయి. సమీప మండీలను పోల్చడానికి ఒకదాన్ని ఎంచుకోండి.",
        locationHint: "సమీప మండీలను పోల్చడానికి ముందు రాష్ట్రం, ఆ తర్వాత జిల్లా, ఆ తర్వాత మండలం / తహసీల్ ఎంచుకోండి.",
        lblStorage: "నిల్వ సామర్థ్యం (రోజులు)",
        phStorage: "ఈ రోజే అమ్మితే 0",
        storageHint: "పంట పాడవకుండా ఎన్ని రోజులు నిల్వ ఉంచగలరు?",
        findBestMarket: "ఉత్తమ మండిని కనుగొనండి →",
        calculating: "మండీలను పోల్చుతున్నాము...",
        resultsTitle: "📊 మార్కెట్ పోలిక",
        resultsSubtitle: "రవాణా, నిల్వ, పాడయ్యే నష్టం & మండి రుసుముల తర్వాత మీకు సమీపంలోని 10 మండీల ర్యాంకింగ్.",
        editDetails: "← వివరాలు మార్చండి",
        rankedMandisTitle: "నికర లాభం ప్రకారం సమీప మండీలు (ఈ రోజు అమ్మకం)",
        simulatedBadge: "అంచనా డెమో డేటా",
        disclaimerText: "గమనిక: ధరలు, రోడ్డు దూరాలు మరియు ఖర్చులు డెమో డేటా మాత్రమే — లైవ్ Agmarknet/eNAM ధరలు కావు. రవాణాకు ముందు లైవ్ ధరను నిర్ధారించుకోండి.",
        advisorTitle: "🤖 AI మండి సలహాదారు",
        advisorSubtitle: "మీ పంట లెక్కల ఆధారంగా ఖచ్చితమైన సలహాలు",
        getAiRec: "✨ AI సలహా పొందండి",
        thinking: "ఆలోచిస్తోంది...",
        quickAskLabel: "త్వరిత ప్రశ్నలు:",
        chatPlaceholder: "తెలుగు, English లేదా Tanglish లో అడగండి...",
        sendBtn: "పంపండి",
        footerText: "© 2026 AgriGuide — తెలివిగా అమ్మండి, త్వరగా కాదు | స్మార్ట్ వ్యవసాయ మార్కెట్ సహాయకుడు",
        chatEmpty: "\"AI సలహా పొందండి\" పై క్లిక్ చేయండి లేదా ధరలు, మండీలు, రవాణా, నిల్వ, పాడయ్యే నష్టం గురించి క్రింద అడగండి.",
        showAll: "అన్ని {n} సమీప మండీలు చూడండి ↓",
        showTop: "మొదటి 4 మండీలు మాత్రమే ↑",
        timingHeading: "⏰ ఈ రోజు అమ్మాలా లేదా ఆగాలా?",
        waitPill: "{d} రోజు(లు) ఆగడం మంచిది",
        sellNowPill: "ఈ రోజే అమ్మడం ఉత్తమం",
        dayToday: "ఈ రోజు (Day 0)",
        dayLabel: "{d}వ రోజు",
        sumFarmer: "రైతు",
        sumCrop: "పంట",
        sumQty: "పరిమాణం",
        sumQuality: "నాణ్యత",
        sumLocation: "మండలం / జిల్లా / రాష్ట్రం",
        sumStorage: "నిల్వ",
        sumDays: "రోజులు",
        insBestProfit: "🏆 ఈ రోజు అత్యధిక నికర లాభం",
        insTiming: "⏰ ఉత్తమ అమ్మకపు సమయం",
        insTimingNow: "ఈ రోజే అమ్మండి",
        insTimingWait: "{d} రోజు(లు) ఆగండి",
        insTradeoff: "📍 ధర vs దూరం",
        badgeBest: "అత్యధిక లాభం",
        badgeClosest: "సమీప మండి",
        badgeHighestPrice: "అత్యధిక ధర",
        netProfit: "నికర లాభం",
        grossRev: "మొత్తం ఆదాయం",
        priceKg: "నాణ్యత ధర",
        transport: "రవాణా ఖర్చు",
        storageCost: "నిల్వ ఖర్చు",
        spoilage: "పాడయ్యే నష్టం",
        marketFees: "మండి & లోడింగ్ రుసుము",
        totalExp: "మొత్తం ఖర్చులు",
        effPrice: "నికర ₹/kg",
        estDist: "సుమారు దూరం",
        geminiBadge: "Gemini AI",
        fallbackBadge: "డేటా సారాంశం",
        readyBadge: "సిద్ధం",
        quickPrompts: [
            "మొదటి 2 మండీలను పోల్చి చెప్పండి",
            "రవాణా, నిల్వ మరియు పాడయ్యే ఖర్చులను వివరించండి",
            "ఈ రోజే అమ్మాలా లేక కొన్ని రోజులు ఆగాలా?",
            "Which mandi gives the highest net profit?"
        ]
    }
};

const QUALITY_LABELS = {
    High: { en: "High", te: "ఉత్తమ (High)" },
    Medium: { en: "Medium", te: "మధ్యస్థ (Medium)" },
    Low: { en: "Low", te: "సాధారణ (Low)" }
};

let currentLang = localStorage.getItem("agriguide_lang") === "te" ? "te" : "en";
let currentAnalysis = null;
let currentFarmerDetails = null;
let chatHistory = [];
let showAllMandisState = false;
let isAdvisorBusy = false;

const FALLBACK_CATEGORIES = [
    { id: "cereals", labelEn: "Cereals & Millets", labelTe: "ధాన్యాలు & చిరుధాన్యాలు" },
    { id: "pulses", labelEn: "Pulses & Legumes", labelTe: "పప్పు ధాన్యాలు" },
    { id: "oilseeds", labelEn: "Oilseeds", labelTe: "నూనె గింజలు" },
    { id: "vegetables", labelEn: "Vegetables", labelTe: "కూరగాయలు" },
    { id: "fruits", labelEn: "Fruits", labelTe: "పండ్లు" },
    { id: "spices", labelEn: "Spices & Condiments", labelTe: "సుగంధ ద్రవ్యాలు" },
    { id: "cash", labelEn: "Commercial & Cash Crops", labelTe: "వాణిజ్య పంటలు" }
];

const FALLBACK_CROPS = {
    Rice: { category: "cereals", labelEn: "Rice / Paddy", labelTe: "వరి / బియ్యం" },
    Wheat: { category: "cereals", labelEn: "Wheat", labelTe: "గోధుమ" },
    Maize: { category: "cereals", labelEn: "Maize (Corn)", labelTe: "మొక్కజొన్న" },
    Jowar: { category: "cereals", labelEn: "Jowar (Sorghum)", labelTe: "జొన్న" },
    Bajra: { category: "cereals", labelEn: "Bajra (Pearl Millet)", labelTe: "సజ్జ" },
    Ragi: { category: "cereals", labelEn: "Ragi (Finger Millet)", labelTe: "రాగి" },
    Barley: { category: "cereals", labelEn: "Barley", labelTe: "బార్లీ" },
    "Foxtail Millet": { category: "cereals", labelEn: "Foxtail Millet (Korra)", labelTe: "కొర్రలు" },
    "Little Millet": { category: "cereals", labelEn: "Little Millet (Sama)", labelTe: "సామలు" },
    Oats: { category: "cereals", labelEn: "Oats", labelTe: "ఓట్స్" },
    "Red Gram": { category: "pulses", labelEn: "Red Gram (Tur / Arhar)", labelTe: "కందులు" },
    "Black Gram": { category: "pulses", labelEn: "Black Gram (Urad)", labelTe: "మినుములు" },
    "Green Gram": { category: "pulses", labelEn: "Green Gram (Moong)", labelTe: "పెసలు" },
    "Bengal Gram": { category: "pulses", labelEn: "Bengal Gram (Chana)", labelTe: "శనగలు" },
    "Horse Gram": { category: "pulses", labelEn: "Horse Gram (Kulthi)", labelTe: "ఉలవలు" },
    Cowpea: { category: "pulses", labelEn: "Cowpea (Lobia / Alasandalu)", labelTe: "అలసందలు" },
    Lentil: { category: "pulses", labelEn: "Lentil (Masoor)", labelTe: "మసూర్ పప్పు" },
    "Field Pea": { category: "pulses", labelEn: "Field Pea (Matar)", labelTe: "బఠానీ" },
    Groundnut: { category: "oilseeds", labelEn: "Groundnut (Peanut)", labelTe: "వేరుశనగ" },
    Soybean: { category: "oilseeds", labelEn: "Soybean", labelTe: "సోయాబీన్" },
    Sunflower: { category: "oilseeds", labelEn: "Sunflower Seed", labelTe: "పొద్దుతిరుగుడు" },
    Mustard: { category: "oilseeds", labelEn: "Mustard Seed", labelTe: "ఆవాలు" },
    Sesame: { category: "oilseeds", labelEn: "Sesame (Til)", labelTe: "నువ్వులు" },
    Castor: { category: "oilseeds", labelEn: "Castor Seed", labelTe: "ఆముదం" },
    Safflower: { category: "oilseeds", labelEn: "Safflower (Kusuma)", labelTe: "కుసుమ" },
    Tomato: { category: "vegetables", labelEn: "Tomato", labelTe: "టమాటా", basePricePerKg: 27, maxSafeStorageDays: 5, perishability: "High", storageType: "Cool / shaded crates", qualityMultipliers: { High: 1.12, Medium: 1.0, Low: 0.82 } },
    Onion: { category: "vegetables", labelEn: "Onion", labelTe: "ఉల్లిపాయ", basePricePerKg: 24, maxSafeStorageDays: 30, perishability: "Medium", storageType: "Dry aerated shed", qualityMultipliers: { High: 1.10, Medium: 1.0, Low: 0.84 } },
    Potato: { category: "vegetables", labelEn: "Potato", labelTe: "బంగాళదుంప", basePricePerKg: 21, maxSafeStorageDays: 45, perishability: "Medium", storageType: "Cool dark storage", qualityMultipliers: { High: 1.10, Medium: 1.0, Low: 0.85 } },
    Brinjal: { category: "vegetables", labelEn: "Brinjal (Eggplant)", labelTe: "వంకాయ", basePricePerKg: 26, maxSafeStorageDays: 6, perishability: "High", storageType: "Shaded ventilated crates", qualityMultipliers: { High: 1.12, Medium: 1.0, Low: 0.82 } },
    Okra: { category: "vegetables", labelEn: "Okra (Bhindi)", labelTe: "బెండకాయ", basePricePerKg: 32, maxSafeStorageDays: 4, perishability: "High", storageType: "Cool moist crates", qualityMultipliers: { High: 1.12, Medium: 1.0, Low: 0.80 } },
    Cabbage: { category: "vegetables", labelEn: "Cabbage", labelTe: "క్యాబేజీ", basePricePerKg: 18, maxSafeStorageDays: 14, perishability: "Medium", storageType: "Cool ventilated shed", qualityMultipliers: { High: 1.10, Medium: 1.0, Low: 0.84 } },
    Cauliflower: { category: "vegetables", labelEn: "Cauliflower", labelTe: "కాలీఫ్లవర్", basePricePerKg: 24, maxSafeStorageDays: 7, perishability: "High", storageType: "Cool shaded crates", qualityMultipliers: { High: 1.12, Medium: 1.0, Low: 0.82 } },
    "Green Chilli": { category: "vegetables", labelEn: "Green Chilli", labelTe: "పచ్చి మిర్చి", basePricePerKg: 46, maxSafeStorageDays: 8, perishability: "High", storageType: "Mesh bags / cool shade", qualityMultipliers: { High: 1.12, Medium: 1.0, Low: 0.82 } },
    Carrot: { category: "vegetables", labelEn: "Carrot", labelTe: "క్యారెట్", basePricePerKg: 34, maxSafeStorageDays: 18, perishability: "Medium", storageType: "Cool storage", qualityMultipliers: { High: 1.12, Medium: 1.0, Low: 0.84 } },
    "Bitter Gourd": { category: "vegetables", labelEn: "Bitter Gourd (Karela)", labelTe: "కాకరకాయ", basePricePerKg: 38, maxSafeStorageDays: 5, perishability: "High", storageType: "Cool baskets", qualityMultipliers: { High: 1.12, Medium: 1.0, Low: 0.82 } },
    "Bottle Gourd": { category: "vegetables", labelEn: "Bottle Gourd (Lauki)", labelTe: "సొరకాయ", basePricePerKg: 20, maxSafeStorageDays: 10, perishability: "Medium", storageType: "Shaded ventilated floor", qualityMultipliers: { High: 1.10, Medium: 1.0, Low: 0.84 } },
    Garlic: { category: "vegetables", labelEn: "Garlic", labelTe: "వెల్లుల్లి", basePricePerKg: 115, maxSafeStorageDays: 60, perishability: "Low", storageType: "Dry aerated mesh bags", qualityMultipliers: { High: 1.14, Medium: 1.0, Low: 0.82 } },
    Mango: { category: "fruits", labelEn: "Mango", labelTe: "మామిడి", basePricePerKg: 56, maxSafeStorageDays: 6, perishability: "High", storageType: "Ventilated padded crates", qualityMultipliers: { High: 1.18, Medium: 1.0, Low: 0.78 } },
    Banana: { category: "fruits", labelEn: "Banana", labelTe: "అరటిపండు", basePricePerKg: 28, maxSafeStorageDays: 5, perishability: "High", storageType: "Cool hanging/crates", qualityMultipliers: { High: 1.12, Medium: 1.0, Low: 0.82 } },
    Pomegranate: { category: "fruits", labelEn: "Pomegranate", labelTe: "దానిమ్మ", basePricePerKg: 95, maxSafeStorageDays: 25, perishability: "Medium", storageType: "Cool ventilated cartons", qualityMultipliers: { High: 1.16, Medium: 1.0, Low: 0.80 } },
    Guava: { category: "fruits", labelEn: "Guava", labelTe: "జామ", basePricePerKg: 40, maxSafeStorageDays: 6, perishability: "High", storageType: "Shaded cushioned crates", qualityMultipliers: { High: 1.12, Medium: 1.0, Low: 0.82 } },
    Papaya: { category: "fruits", labelEn: "Papaya", labelTe: "బొప్పాయి", basePricePerKg: 24, maxSafeStorageDays: 5, perishability: "High", storageType: "Single-layer padded crates", qualityMultipliers: { High: 1.12, Medium: 1.0, Low: 0.80 } },
    Grapes: { category: "fruits", labelEn: "Grapes", labelTe: "ద్రాక్ష", basePricePerKg: 74, maxSafeStorageDays: 8, perishability: "High", storageType: "Cold-chain boxes", qualityMultipliers: { High: 1.16, Medium: 1.0, Low: 0.80 } },
    "Sweet Lime": { category: "fruits", labelEn: "Sweet Lime (Mosambi)", labelTe: "బత్తాయి", basePricePerKg: 42, maxSafeStorageDays: 20, perishability: "Medium", storageType: "Cool aerated crates", qualityMultipliers: { High: 1.12, Medium: 1.0, Low: 0.84 } },
    Orange: { category: "fruits", labelEn: "Orange (Santra)", labelTe: "నారింజ", basePricePerKg: 48, maxSafeStorageDays: 18, perishability: "Medium", storageType: "Cool ventilated crates", qualityMultipliers: { High: 1.14, Medium: 1.0, Low: 0.82 } },
    Chilli: { category: "spices", labelEn: "Dry Red Chilli", labelTe: "ఎండు మిర్చి", basePricePerKg: 88, maxSafeStorageDays: 60, perishability: "Low", storageType: "Cold storage / dry gunny bags", qualityMultipliers: { High: 1.14, Medium: 1.0, Low: 0.80 } },
    Turmeric: { category: "spices", labelEn: "Turmeric (Haldi)", labelTe: "పసుపు", basePricePerKg: 132, maxSafeStorageDays: 120, perishability: "Low", storageType: "Dry warehouse bags", qualityMultipliers: { High: 1.15, Medium: 1.0, Low: 0.82 } },
    Ginger: { category: "spices", labelEn: "Ginger (Adrak)", labelTe: "అల్లం", basePricePerKg: 92, maxSafeStorageDays: 30, perishability: "Medium", storageType: "Dry cool sand/crates", qualityMultipliers: { High: 1.14, Medium: 1.0, Low: 0.82 } },
    "Coriander Seed": { category: "spices", labelEn: "Coriander Seed (Dhania)", labelTe: "ధనియాలు", basePricePerKg: 78, maxSafeStorageDays: 120, perishability: "Low", storageType: "Dry sealed sacks", qualityMultipliers: { High: 1.12, Medium: 1.0, Low: 0.84 } },
    Cumin: { category: "spices", labelEn: "Cumin (Jeera)", labelTe: "జీలకర్ర", basePricePerKg: 245, maxSafeStorageDays: 150, perishability: "Low", storageType: "Dry airtight bags", qualityMultipliers: { High: 1.14, Medium: 1.0, Low: 0.82 } },
    "Black Pepper": { category: "spices", labelEn: "Black Pepper", labelTe: "మిరియాలు", basePricePerKg: 580, maxSafeStorageDays: 180, perishability: "Low", storageType: "Moisture-free lined bags", qualityMultipliers: { High: 1.15, Medium: 1.0, Low: 0.82 } },
    Cotton: { category: "cash", labelEn: "Cotton (Kapas)", labelTe: "పత్తి" },
    Sugarcane: { category: "cash", labelEn: "Sugarcane", labelTe: "చెరకు" },
    Jute: { category: "cash", labelEn: "Jute (Raw Fibre)", labelTe: "జనపనార" },
    Coffee: { category: "cash", labelEn: "Coffee (Dry Beans)", labelTe: "కాఫీ" },
    Tea: { category: "cash", labelEn: "Tea (Green Leaf)", labelTe: "తేయాకు" }
};

let catalogCategories = FALLBACK_CATEGORIES;
let catalogCrops = FALLBACK_CROPS;
let allStatesData = [];

function t(key, vars = {}) {
    let text = I18N[currentLang][key] ?? I18N.en[key] ?? key;
    for (const [k, v] of Object.entries(vars)) {
        text = text.replace(`{${k}}`, String(v));
    }
    return text;
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatINR(num) {
    return "₹" + Number(num || 0).toLocaleString("en-IN");
}

function formatSafeMarkdown(text) {
    let html = escapeHtml(text);
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/(^|\s)_([^_]+)_(\s|$|\.)/g, "$1<em>$2</em>$3");
    html = html.replace(/\n/g, "<br>");
    return html;
}

function getMandiDisplayName(mandi) {
    if (currentLang === "te" && mandi.nameTe) {
        return `${mandi.nameTe} (${mandi.name})`;
    }
    return mandi.name;
}

/* PRODUCE IMAGES (verified local assets in images/) & VISUAL PALETTES */
const CROP_IMAGES = {
    Mango: "images/crop-mango.jpg",
    Banana: "images/crop-banana.jpg"
};

const CROP_VISUALS = {
    Mango: { emoji: "🥭", bg: "linear-gradient(135deg, #fef08a 0%, #f59e0b 55%, #c2410c 100%)" },
    Banana: { emoji: "🍌", bg: "linear-gradient(135deg, #fef9c3 0%, #facc15 55%, #a16207 100%)" },
    Pomegranate: { emoji: "🍎", bg: "linear-gradient(135deg, #fecdd3 0%, #e11d48 55%, #881337 100%)" },
    Guava: { emoji: "🍐", bg: "linear-gradient(135deg, #dcfce7 0%, #4ade80 55%, #166534 100%)" },
    Papaya: { emoji: "🍈", bg: "linear-gradient(135deg, #ffedd5 0%, #fb923c 55%, #9a3412 100%)" },
    Grapes: { emoji: "🍇", bg: "linear-gradient(135deg, #e9d5ff 0%, #7e22ce 55%, #3b0764 100%)" },
    "Sweet Lime": { emoji: "🍋", bg: "linear-gradient(135deg, #ecfccb 0%, #84cc16 55%, #3f6212 100%)" },
    Orange: { emoji: "🍊", bg: "linear-gradient(135deg, #fed7aa 0%, #f97316 55%, #9a3412 100%)" },
    Tomato: { emoji: "🍅", bg: "linear-gradient(135deg, #fee2e2 0%, #ef4444 55%, #991b1b 100%)" },
    Onion: { emoji: "🧅", bg: "linear-gradient(135deg, #f3e8ff 0%, #a855f7 55%, #581c87 100%)" },
    Potato: { emoji: "🥔", bg: "linear-gradient(135deg, #fef3c7 0%, #d97706 55%, #78350f 100%)" },
    Brinjal: { emoji: "🍆", bg: "linear-gradient(135deg, #ddd6fe 0%, #6d28d9 55%, #2e1065 100%)" },
    Okra: { emoji: "🫛", bg: "linear-gradient(135deg, #d1fae5 0%, #10b981 55%, #065f46 100%)" },
    Cabbage: { emoji: "🥬", bg: "linear-gradient(135deg, #dcfce7 0%, #22c55e 55%, #14532d 100%)" },
    Cauliflower: { emoji: "🥦", bg: "linear-gradient(135deg, #f1f5f9 0%, #86efac 55%, #166534 100%)" },
    "Green Chilli": { emoji: "🌶️", bg: "linear-gradient(135deg, #bbf7d0 0%, #16a34a 55%, #14532d 100%)" },
    Carrot: { emoji: "🥕", bg: "linear-gradient(135deg, #ffedd5 0%, #ea580c 55%, #7c2d12 100%)" },
    "Bitter Gourd": { emoji: "🥒", bg: "linear-gradient(135deg, #d9f99d 0%, #15803d 55%, #052e16 100%)" },
    "Bottle Gourd": { emoji: "🥒", bg: "linear-gradient(135deg, #ecfccb 0%, #4d7c0f 55%, #1a2e05 100%)" },
    Garlic: { emoji: "🧄", bg: "linear-gradient(135deg, #f8fafc 0%, #cbd5e1 55%, #475569 100%)" },
    Chilli: { emoji: "🌶️", bg: "linear-gradient(135deg, #fecaca 0%, #dc2626 55%, #7f1d1d 100%)" },
    Turmeric: { emoji: "🫚", bg: "linear-gradient(135deg, #fef08a 0%, #eab308 55%, #854d0e 100%)" },
    Ginger: { emoji: "🫚", bg: "linear-gradient(135deg, #fde68a 0%, #b45309 55%, #451a03 100%)" },
    "Coriander Seed": { emoji: "🌿", bg: "linear-gradient(135deg, #fef3c7 0%, #ca8a04 55%, #713f12 100%)" },
    Cumin: { emoji: "🌾", bg: "linear-gradient(135deg, #fed7aa 0%, #92400e 55%, #431407 100%)" },
    "Black Pepper": { emoji: "⚫", bg: "linear-gradient(135deg, #e2e8f0 0%, #475569 55%, #0f172a 100%)" }
};

const CROP_EMOJIS = Object.fromEntries(
    Object.entries(CROP_VISUALS).map(([k, v]) => [k, v.emoji])
);

const categoryFilters = { fruits: "all", vegetables: "all", spices: "all" };

const SCREEN_TO_NAV = {
    homePage: "navHome",
    fruitsPage: "navFruits",
    vegetablesPage: "navVegetables",
    spicesPage: "navSpices",
    aboutPage: "navAbout"
};

const SCREEN_TO_HASH = {
    homePage: "#home",
    fruitsPage: "#fruits",
    vegetablesPage: "#vegetables",
    spicesPage: "#spices",
    aboutPage: "#about",
    farmerForm: "#sell",
    marketResults: "#results"
};

const HASH_TO_SCREEN = {
    "#home": "homePage",
    "#fruits": "fruitsPage",
    "#vegetables": "vegetablesPage",
    "#spices": "spicesPage",
    "#about": "aboutPage",
    "#sell": "farmerForm"
};

/* SCREEN NAVIGATION */
function showScreen(screenId, { updateHash = true } = {}) {
    const screens = ["homePage", "fruitsPage", "vegetablesPage", "spicesPage", "aboutPage", "farmerForm", "marketResults"];
    screens.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.style.display = id === screenId ? "block" : "none";
    });
    document.querySelectorAll("nav a.nav-link").forEach((link) => {
        link.classList.toggle("active", link.id === SCREEN_TO_NAV[screenId]);
    });
    if (updateHash && SCREEN_TO_HASH[screenId] && window.location.hash !== SCREEN_TO_HASH[screenId]) {
        history.pushState(null, "", SCREEN_TO_HASH[screenId]);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showHome() { showScreen("homePage"); }
function showFruits() { renderCategoryPage("fruits"); showScreen("fruitsPage"); }
function showVegetables() { renderCategoryPage("vegetables"); showScreen("vegetablesPage"); }
function showSpices() { renderCategoryPage("spices"); showScreen("spicesPage"); }
function showAbout() { showScreen("aboutPage"); }
function showForm() { showScreen("farmerForm"); }
function startApp() { showScreen("farmerForm"); }

function sellSpecificCrop(cropKey) {
    showScreen("farmerForm");
    if (cropDropdownCtrl && catalogCrops[cropKey]) {
        cropDropdownCtrl.selectValue(cropKey, true);
    }
    const qtyEl = document.getElementById("farmerName");
    if (qtyEl && !qtyEl.value.trim()) {
        setTimeout(() => qtyEl.focus({ preventScroll: true }), 180);
    } else {
        const amountEl = document.getElementById("quantity");
        if (amountEl) setTimeout(() => amountEl.focus({ preventScroll: true }), 180);
    }
}

/* PRODUCE SECTION PAGES (FRUITS, VEGETABLES, SPICES) */
function getCategoryEntries(catId) {
    return Object.entries(catalogCrops).filter(([, info]) => info.category === catId);
}

function updateHomeCategoryCounts() {
    const counts = {
        fruits: getCategoryEntries("fruits").length,
        vegetables: getCategoryEntries("vegetables").length,
        spices: getCategoryEntries("spices").length
    };
    const fEl = document.getElementById("homeFruitsCount");
    const vEl = document.getElementById("homeVegetablesCount");
    const sEl = document.getElementById("homeSpicesCount");
    if (fEl) fEl.textContent = t("countFruits", { n: counts.fruits });
    if (vEl) vEl.textContent = t("countVegetables", { n: counts.vegetables });
    if (sEl) sEl.textContent = t("countSpices", { n: counts.spices });
}

function renderCategoryStats(catId) {
    const statsEl = document.getElementById(`${catId}Stats`);
    if (!statsEl) return;
    const entries = getCategoryEntries(catId);
    if (entries.length === 0) {
        statsEl.innerHTML = "";
        return;
    }
    const prices = entries.map(([, c]) => Number(c.basePricePerKg || 0)).filter((p) => p > 0);
    const avgPrice = prices.length ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : 0;
    const maxStorage = Math.max(...entries.map(([, c]) => Number(c.maxSafeStorageDays || 0)));

    statsEl.innerHTML = `
        <div class="hero-stat-pill">
            <span>${escapeHtml(t("statItems"))}</span>
            <strong>${entries.length}</strong>
        </div>
        <div class="hero-stat-pill">
            <span>${escapeHtml(t("statAvgPrice"))}</span>
            <strong>₹${avgPrice}/kg</strong>
        </div>
        <div class="hero-stat-pill">
            <span>${escapeHtml(t("statMaxStorage"))}</span>
            <strong>${maxStorage} ${escapeHtml(t("daysUnit"))}</strong>
        </div>
    `;
}

function setCategoryFilter(catId, filterVal) {
    categoryFilters[catId] = filterVal;
    const container = document.getElementById(`${catId}PerishFilters`);
    if (container) {
        container.querySelectorAll(".filter-chip").forEach((btn) => {
            btn.classList.toggle("active", btn.getAttribute("data-filter") === filterVal);
        });
    }
    renderCategoryGrid(catId);
}

function handleProduceImageError(imgEl, emoji) {
    const parent = imgEl.parentElement;
    if (!parent) return;
    imgEl.remove();
    if (!parent.querySelector(".produce-fallback-emoji")) {
        const span = document.createElement("span");
        span.className = "produce-fallback-emoji";
        span.setAttribute("aria-hidden", "true");
        span.textContent = emoji;
        parent.insertBefore(span, parent.firstChild);
    }
}

function renderCategoryGrid(catId) {
    const gridEl = document.getElementById(`${catId}Grid`);
    if (!gridEl) return;

    const searchVal = (document.getElementById(`${catId}Search`)?.value || "").trim().toLowerCase();
    const sortVal = document.getElementById(`${catId}Sort`)?.value || "default";
    const perishFilter = categoryFilters[catId] || "all";

    let items = getCategoryEntries(catId).filter(([key, info]) => {
        if (perishFilter !== "all" && (info.perishability || "") !== perishFilter) return false;
        if (!searchVal) return true;
        const haystack = `${key} ${info.labelEn || ""} ${info.labelTe || ""} ${info.storageType || ""}`.toLowerCase();
        return haystack.includes(searchVal);
    });

    if (sortVal === "price-asc") {
        items.sort(([, a], [, b]) => Number(a.basePricePerKg || 0) - Number(b.basePricePerKg || 0));
    } else if (sortVal === "price-desc") {
        items.sort(([, a], [, b]) => Number(b.basePricePerKg || 0) - Number(a.basePricePerKg || 0));
    } else if (sortVal === "storage-desc") {
        items.sort(([, a], [, b]) => Number(b.maxSafeStorageDays || 0) - Number(a.maxSafeStorageDays || 0));
    }

    if (items.length === 0) {
        gridEl.innerHTML = `<div class="produce-empty">${escapeHtml(t("noCategoryMatch"))}</div>`;
        return;
    }

    gridEl.innerHTML = items
        .map(([key, info]) => {
            const primary = currentLang === "te" ? info.labelTe : info.labelEn;
            const secondary = currentLang === "te" ? info.labelEn : info.labelTe;
            const basePrice = Number(info.basePricePerKg || 0);
            const highMult = info.qualityMultipliers?.High ?? 1.12;
            const lowMult = info.qualityMultipliers?.Low ?? 0.84;
            const highPrice = Math.round(basePrice * highMult);
            const lowPrice = Math.round(basePrice * lowMult);
            const perish = info.perishability || "Medium";
            const perishClass = perish === "High" ? "perish-high" : perish === "Low" ? "perish-low" : "perish-medium";
            const perishLabel = perish === "High" ? t("perishHigh") : perish === "Low" ? t("perishLow") : t("perishMedium");
            const storageDays = Number(info.maxSafeStorageDays || 0);
            const imgSrc = CROP_IMAGES[key] || "";
            const visual = CROP_VISUALS[key] || { emoji: "🌱", bg: "linear-gradient(135deg, #dcfce7 0%, #22c55e 100%)" };
            const emoji = visual.emoji;

            const mediaInner = imgSrc
                ? `<img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(info.labelEn)}" loading="lazy" onerror="handleProduceImageError(this, '${escapeHtml(emoji)}')">`
                : `<div class="produce-art-orb" aria-hidden="true"><span>${escapeHtml(emoji)}</span></div>`;

            const mediaStyle = imgSrc ? "" : ` style="background: ${escapeHtml(visual.bg)};"`;

            return `
                <article class="produce-card">
                    <div class="produce-media"${mediaStyle}>
                        ${mediaInner}
                        <span class="produce-badge-perish ${perishClass}">${escapeHtml(perishLabel)}</span>
                        <span class="produce-price-tag">₹${basePrice}/kg</span>
                    </div>
                    <div class="produce-body">
                        <h3>${escapeHtml(primary)}</h3>
                        <p class="produce-sub-name">${escapeHtml(secondary)}</p>
                        <div class="produce-meta-grid">
                            <div>
                                <span>${escapeHtml(t("qualityRangeLbl"))}</span>
                                <strong>₹${highPrice} / ₹${lowPrice}</strong>
                            </div>
                            <div>
                                <span>${escapeHtml(t("shelfLifeLbl"))}</span>
                                <strong>${storageDays} ${escapeHtml(t("daysUnit"))}</strong>
                            </div>
                        </div>
                        <p class="produce-storage-note">📦 ${escapeHtml(info.storageType || "Ventilated storage")}</p>
                        <button type="button" class="produce-sell-btn" data-crop-key="${escapeHtml(key)}">${escapeHtml(t("sellThisCrop"))}</button>
                    </div>
                </article>
            `;
        })
        .join("");

    gridEl.querySelectorAll(".produce-sell-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            sellSpecificCrop(btn.getAttribute("data-crop-key"));
        });
    });
}

function renderCategoryPage(catId) {
    renderCategoryStats(catId);
    renderCategoryGrid(catId);
}

function renderAllCategoryPages() {
    updateHomeCategoryCounts();
    renderCategoryPage("fruits");
    renderCategoryPage("vegetables");
    renderCategoryPage("spices");
}

/* REUSABLE SEARCHABLE DROPDOWN (STRICT SELECTION — NO FREE-TEXT VALUE) */
const openDropdownRegistry = [];
let cropDropdownCtrl = null;
let stateDropdownCtrl = null;
let districtDropdownCtrl = null;
let mandalDropdownCtrl = null;

function clearFormErrorIfMatches(msgKeys) {
    const errorEl = document.getElementById("formError");
    if (!errorEl || errorEl.hidden) return;
    if (msgKeys.some((k) => errorEl.textContent === t(k))) {
        errorEl.hidden = true;
    }
}

function closeAllDropdowns(exceptWrap = null) {
    openDropdownRegistry.forEach((ctrl) => {
        if (ctrl.wrap !== exceptWrap) {
            ctrl.close();
        }
    });
}

function createSearchableDropdown({
    wrapId,
    hiddenId,
    triggerId,
    triggerTextId,
    panelId,
    searchId,
    listId,
    getPlaceholder,
    getNoMatchText,
    onSelect
}) {
    const wrap = document.getElementById(wrapId);
    const hidden = document.getElementById(hiddenId);
    const trigger = document.getElementById(triggerId);
    const triggerText = document.getElementById(triggerTextId);
    const panel = document.getElementById(panelId);
    const search = document.getElementById(searchId);
    const listEl = document.getElementById(listId);

    if (!wrap || !hidden || !trigger || !triggerText || !panel || !search || !listEl) {
        return null;
    }

    let isOpen = false;
    let isDisabled = trigger.disabled;
    let groups = []; // [{ label, options: [{ value, label, subLabel?, searchText? }] }]
    let activeIndex = -1;

    function getFlatOptions() {
        const flat = [];
        groups.forEach((g) => {
            g.options.forEach((opt) => flat.push(opt));
        });
        return flat;
    }

    function updateTriggerDisplay() {
        const selected = getFlatOptions().find((opt) => opt.value === hidden.value);
        if (selected) {
            triggerText.textContent = selected.displayLabel || selected.label;
            triggerText.classList.remove("is-placeholder");
        } else {
            triggerText.textContent = getPlaceholder();
            triggerText.classList.add("is-placeholder");
        }
    }

    function setActiveOption(index) {
        const buttons = listEl.querySelectorAll(".combo-option");
        if (buttons.length === 0) {
            activeIndex = -1;
            return;
        }
        activeIndex = Math.max(0, Math.min(index, buttons.length - 1));
        buttons.forEach((btn, idx) => {
            btn.classList.toggle("is-active", idx === activeIndex);
        });
        buttons[activeIndex]?.scrollIntoView({ block: "nearest" });
    }

    function renderList(filterText = "") {
        const query = filterText.trim().toLowerCase();
        const selectedVal = hidden.value;
        let totalMatched = 0;
        let html = "";

        groups.forEach((group) => {
            const matched = group.options.filter((opt) => {
                if (!query) return true;
                const haystack = [
                    opt.value,
                    opt.label,
                    opt.subLabel || "",
                    opt.searchText || "",
                    group.label || ""
                ]
                    .join(" ")
                    .toLowerCase();
                return haystack.includes(query);
            });

            if (matched.length === 0) return;
            totalMatched += matched.length;

            if (group.label) {
                html += `<div class="combo-group-title">${escapeHtml(group.label)} (${matched.length})</div>`;
            }

            matched.forEach((opt) => {
                const isSelected = opt.value === selectedVal;
                html += `
                    <button
                        type="button"
                        class="combo-option ${isSelected ? "is-selected" : ""}"
                        role="option"
                        aria-selected="${isSelected ? "true" : "false"}"
                        data-value="${escapeHtml(opt.value)}"
                    >
                        <span class="combo-option-main">
                            <span>${escapeHtml(opt.label)}</span>
                            ${opt.subLabel ? `<span class="combo-option-sub">${escapeHtml(opt.subLabel)}</span>` : ""}
                        </span>
                        ${isSelected ? `<span class="combo-option-check" aria-hidden="true">✓</span>` : ""}
                    </button>
                `;
            });
        });

        // Only show "No matching ..." when the user actively typed a search query
        if (totalMatched === 0 && query.length > 0) {
            html = `<div class="combo-empty">${escapeHtml(getNoMatchText())}</div>`;
        }

        listEl.innerHTML = html;
        activeIndex = -1;

        listEl.querySelectorAll(".combo-option").forEach((btn) => {
            btn.addEventListener("click", () => {
                const value = btn.getAttribute("data-value") || "";
                selectValue(value, true);
            });
        });
    }

    function selectValue(value, notify = true) {
        const valid = getFlatOptions().find((opt) => opt.value === value);
        const nextVal = valid ? valid.value : "";
        const changed = hidden.value !== nextVal;
        hidden.value = nextVal;
        updateTriggerDisplay();
        close();
        if (notify && typeof onSelect === "function") {
            onSelect(nextVal, changed, valid || null);
        }
    }

    function open() {
        if (isDisabled) return;
        closeAllDropdowns(wrap);
        isOpen = true;
        wrap.classList.add("is-open");
        panel.hidden = false;
        trigger.setAttribute("aria-expanded", "true");
        // Always reset filter on open so ALL options are immediately visible
        search.value = "";
        renderList("");

        // Scroll selected item into view if one is already selected
        const selectedBtn = listEl.querySelector(".combo-option.is-selected");
        if (selectedBtn) {
            selectedBtn.scrollIntoView({ block: "nearest" });
        }

        // Auto-focus search on fine-pointer (desktop) devices without forcing mobile keyboard open
        if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
            search.focus({ preventScroll: true });
        }
    }

    function close(restoreFocus = false) {
        if (!isOpen && panel.hidden) return;
        isOpen = false;
        wrap.classList.remove("is-open");
        panel.hidden = true;
        trigger.setAttribute("aria-expanded", "false");
        activeIndex = -1;
        if (restoreFocus && !isDisabled) {
            trigger.focus();
        }
    }

    function setDisabled(disabled) {
        isDisabled = Boolean(disabled);
        trigger.disabled = isDisabled;
        if (isDisabled) {
            close();
        }
        updateTriggerDisplay();
    }

    function setGroups(nextGroups, { preserveValue = true } = {}) {
        groups = Array.isArray(nextGroups) ? nextGroups : [];
        if (!preserveValue || !getFlatOptions().some((opt) => opt.value === hidden.value)) {
            hidden.value = "";
        }
        updateTriggerDisplay();
        if (isOpen) {
            renderList(search.value);
        }
    }

    function clearValue() {
        hidden.value = "";
        search.value = "";
        updateTriggerDisplay();
        if (isOpen) {
            renderList("");
        }
    }

    trigger.addEventListener("click", () => {
        if (isDisabled) return;
        if (isOpen) {
            close();
        } else {
            open();
        }
    });

    trigger.addEventListener("keydown", (e) => {
        if (isDisabled) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (!isOpen) open();
            const buttons = listEl.querySelectorAll(".combo-option");
            if (buttons.length > 0) setActiveOption(e.key === "ArrowDown" ? 0 : buttons.length - 1);
        } else if (e.key === "Escape" && isOpen) {
            e.preventDefault();
            close(true);
        }
    });

    search.addEventListener("input", (e) => {
        renderList(e.target.value);
    });

    search.addEventListener("keydown", (e) => {
        const buttons = listEl.querySelectorAll(".combo-option");
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveOption(activeIndex + 1);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveOption(activeIndex <= 0 ? buttons.length - 1 : activeIndex - 1);
        } else if (e.key === "Enter") {
            e.preventDefault();
            if (activeIndex >= 0 && buttons[activeIndex]) {
                buttons[activeIndex].click();
            } else if (buttons.length === 1) {
                buttons[0].click();
            }
        } else if (e.key === "Escape") {
            e.preventDefault();
            close(true);
        }
    });

    const controller = {
        wrap,
        open,
        close,
        setDisabled,
        setGroups,
        clearValue,
        selectValue,
        refreshLabels: () => {
            updateTriggerDisplay();
            if (isOpen) renderList(search.value);
        },
        focusTrigger: () => trigger.focus(),
        getValue: () => hidden.value,
        hasValidValue: (val) => getFlatOptions().some((opt) => opt.value === val)
    };

    openDropdownRegistry.push(controller);
    return controller;
}

document.addEventListener("click", (e) => {
    const clickedInside = openDropdownRegistry.some((ctrl) => ctrl.wrap.contains(e.target));
    if (!clickedInside) {
        closeAllDropdowns();
    }
});

/* CROP CATALOG — ALL 56 CROPS IN SEARCHABLE DROPDOWN */
function updateSelectedCropBadge() {
    const input = document.getElementById("cropName");
    const badge = document.getElementById("selectedCropBadge");
    if (!input || !badge) return;

    const key = input.value;
    const info = catalogCrops[key];
    if (!key || !info) {
        badge.hidden = true;
        badge.textContent = "";
        return;
    }

    const label =
        currentLang === "te"
            ? `${info.labelTe} (${info.labelEn})`
            : `${info.labelEn} (${info.labelTe})`;
    badge.textContent = `${t("selectedCropPrefix")} ${label}`;
    badge.hidden = false;
}

function renderCropOptions() {
    if (!cropDropdownCtrl) return;
    const entries = Object.entries(catalogCrops);
    if (entries.length === 0) return;

    const groups = catalogCategories
        .map((cat) => {
            const catCrops = entries
                .filter(([, info]) => info.category === cat.id)
                .map(([key, info]) => {
                    const primary = currentLang === "te" ? info.labelTe : info.labelEn;
                    const secondary = currentLang === "te" ? info.labelEn : info.labelTe;
                    return {
                        value: key,
                        label: `${primary} · ${secondary}`,
                        displayLabel: `${primary} (${secondary})`,
                        searchText: `${key} ${info.labelEn} ${info.labelTe || ""} ${cat.labelEn} ${cat.labelTe}`
                    };
                });

            return {
                label: currentLang === "te" ? cat.labelTe : cat.labelEn,
                options: catCrops
            };
        })
        .filter((g) => g.options.length > 0);

    cropDropdownCtrl.setGroups(groups, { preserveValue: true });
    updateSelectedCropBadge();
}

/* CASCADING STATE -> DISTRICT -> MANDAL DROPDOWNS (28 INDIAN STATES ONLY) */
function renderStateOptions() {
    if (!stateDropdownCtrl || allStatesData.length === 0) return;

    const toOpt = (s) => {
        const display =
            currentLang === "te" && s.nameTe ? `${s.nameTe} (${s.name})` : s.name;
        return {
            value: s.code,
            label: display,
            displayLabel: display,
            searchText: `${s.code} ${s.name} ${s.nameTe || ""}`
        };
    };

    const states = allStatesData
        .filter((s) => s.type === "state")
        .sort((a, b) => a.name.localeCompare(b.name))
        .map(toOpt);

    stateDropdownCtrl.setGroups(
        [{ label: t("statesGroup"), options: states }],
        { preserveValue: true }
    );
}

function renderDistrictOptions(stateCode, { preserveValue = false } = {}) {
    if (!districtDropdownCtrl) return;

    const stateObj = allStatesData.find((s) => s.code === stateCode);
    if (!stateObj) {
        districtDropdownCtrl.clearValue();
        districtDropdownCtrl.setGroups([], { preserveValue: false });
        districtDropdownCtrl.setDisabled(true);
        renderMandalOptions("", "", { preserveValue: false });
        return;
    }

    const sortedDistricts = [...stateObj.districts]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((d) => ({
            value: d.name,
            label: d.name,
            displayLabel: d.name,
            searchText: `${d.name} ${stateObj.name}`
        }));

    districtDropdownCtrl.setGroups([{ label: "", options: sortedDistricts }], { preserveValue });
    districtDropdownCtrl.setDisabled(false);

    if (!preserveValue) {
        districtDropdownCtrl.clearValue();
    }

    renderMandalOptions(stateCode, districtDropdownCtrl.getValue(), { preserveValue });
}

function renderMandalOptions(stateCode, districtName, { preserveValue = false } = {}) {
    const hintEl = document.getElementById("mandalHint");
    if (!mandalDropdownCtrl) return;

    const stateObj = allStatesData.find((s) => s.code === stateCode);
    const distObj = stateObj?.districts?.find((d) => d.name === districtName);
    const mandals = Array.isArray(distObj?.mandals)
        ? [...new Set(distObj.mandals)].sort((a, b) => a.localeCompare(b))
        : [];

    if (!stateObj || !distObj || mandals.length === 0) {
        mandalDropdownCtrl.clearValue();
        mandalDropdownCtrl.setGroups([], { preserveValue: false });
        mandalDropdownCtrl.setDisabled(true);
        if (hintEl) hintEl.textContent = t("locationHint");
        return;
    }

    const mandalOpts = mandals.map((m) => ({
        value: m,
        label: m,
        displayLabel: m,
        searchText: `${m} ${distObj.name} ${stateObj.name}`
    }));

    mandalDropdownCtrl.setGroups([{ label: "", options: mandalOpts }], { preserveValue });
    mandalDropdownCtrl.setDisabled(false);

    if (!preserveValue) {
        mandalDropdownCtrl.clearValue();
    }

    if (hintEl) {
        hintEl.textContent = t("mandalCountHint", { n: mandals.length, d: distObj.name });
    }
}

function initFormDropdowns() {
    cropDropdownCtrl = createSearchableDropdown({
        wrapId: "cropDropdown",
        hiddenId: "cropName",
        triggerId: "cropTrigger",
        triggerTextId: "cropTriggerText",
        panelId: "cropDropdownPanel",
        searchId: "cropSearch",
        listId: "cropDropdownList",
        getPlaceholder: () => t("optSelectCrop"),
        getNoMatchText: () => t("noCropMatch"),
        onSelect: () => {
            updateSelectedCropBadge();
            clearFormErrorIfMatches(["cropRequiredError"]);
        }
    });

    stateDropdownCtrl = createSearchableDropdown({
        wrapId: "stateDropdown",
        hiddenId: "stateSelect",
        triggerId: "stateTrigger",
        triggerTextId: "stateTriggerText",
        panelId: "stateDropdownPanel",
        searchId: "stateSearch",
        listId: "stateDropdownList",
        getPlaceholder: () => t("optSelectState"),
        getNoMatchText: () => t("noStateMatch"),
        onSelect: (stateCode, changed) => {
            if (changed) {
                renderDistrictOptions(stateCode, { preserveValue: false });
            }
            clearFormErrorIfMatches(["stateRequiredError", "districtRequiredError", "mandalRequiredError"]);
        }
    });

    districtDropdownCtrl = createSearchableDropdown({
        wrapId: "districtDropdown",
        hiddenId: "districtSelect",
        triggerId: "districtTrigger",
        triggerTextId: "districtTriggerText",
        panelId: "districtDropdownPanel",
        searchId: "districtSearch",
        listId: "districtDropdownList",
        getPlaceholder: () =>
            stateDropdownCtrl?.getValue() ? t("optSelectDistrictReady") : t("optSelectDistrict"),
        getNoMatchText: () => t("noDistrictMatch"),
        onSelect: (districtName, changed) => {
            const stateCode = stateDropdownCtrl?.getValue() || "";
            if (changed) {
                renderMandalOptions(stateCode, districtName, { preserveValue: false });
            }
            clearFormErrorIfMatches(["districtRequiredError", "mandalRequiredError"]);
        }
    });

    mandalDropdownCtrl = createSearchableDropdown({
        wrapId: "mandalDropdown",
        hiddenId: "mandalInput",
        triggerId: "mandalTrigger",
        triggerTextId: "mandalTriggerText",
        panelId: "mandalDropdownPanel",
        searchId: "mandalSearch",
        listId: "mandalDropdownList",
        getPlaceholder: () =>
            districtDropdownCtrl?.getValue() ? t("optSelectMandalReady") : t("optSelectMandalFirst"),
        getNoMatchText: () => t("noMandalMatch"),
        onSelect: () => {
            clearFormErrorIfMatches(["mandalRequiredError"]);
        }
    });

    // District & Mandal start disabled until parent dropdown is selected
    districtDropdownCtrl?.setDisabled(true);
    mandalDropdownCtrl?.setDisabled(true);
}

/* LANGUAGE SWITCHER */
function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.getElementById("langEnBtn")?.classList.toggle("active", currentLang === "en");
    document.getElementById("langTeBtn")?.classList.toggle("active", currentLang === "te");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        el.setAttribute("placeholder", t(key));
    });

    renderCropOptions();
    renderAllCategoryPages();
    renderStateOptions();
    const stateCode = document.getElementById("stateSelect")?.value || "";
    const districtVal = document.getElementById("districtSelect")?.value || "";
    renderDistrictOptions(stateCode, { preserveValue: true });
    if (stateCode && districtVal) {
        renderMandalOptions(stateCode, districtVal, { preserveValue: true });
    }
    cropDropdownCtrl?.refreshLabels();
    stateDropdownCtrl?.refreshLabels();
    districtDropdownCtrl?.refreshLabels();
    mandalDropdownCtrl?.refreshLabels();

    renderQuickPromptChips();
    if (currentAnalysis) {
        renderAnalysis(currentAnalysis);
    }
    renderChatMessages();
}

function setLanguage(lang) {
    currentLang = lang === "te" ? "te" : "en";
    localStorage.setItem("agriguide_lang", currentLang);
    applyTranslations();
}

/* INITIAL DATA LOAD FROM BACKEND */
async function loadCatalogAndLocations() {
    try {
        const [mandisRes, locsRes] = await Promise.all([
            fetch(`${API_BASE_URL}/api/mandis`),
            fetch(`${API_BASE_URL}/api/locations`)
        ]);

        if (mandisRes.ok) {
            const mData = await mandisRes.json();
            catalogCategories = mData.categories || [];
            catalogCrops = mData.crops || {};
            renderCropOptions();
            renderAllCategoryPages();
        }

        if (locsRes.ok) {
            const lData = await locsRes.json();
            // Exclude Union Territories — show only the 28 Indian States
            allStatesData = (lData.states || []).filter((s) => s.type === "state");
            renderStateOptions();
            const currentState = stateDropdownCtrl?.getValue() || "";
            if (currentState) {
                renderDistrictOptions(currentState, { preserveValue: true });
            }
        }
    } catch (err) {
        console.error("Failed to load catalog/locations:", err);
        const errorEl = document.getElementById("formError");
        if (errorEl) {
            errorEl.textContent = "Backend server is not reachable at http://localhost:5000. Please run `npm start` inside backend/.";
            errorEl.hidden = false;
        }
    }
}

/* RESULTS RENDERING */
function renderAnalysis(analysis) {
    const { farmerDetails, locationInfo, cropProfile, todayResults, highlights, timingAdvice } = analysis;

    const cropLabel = currentLang === "te" ? cropProfile.labelTe : cropProfile.labelEn;
    const qualityLabel = QUALITY_LABELS[farmerDetails.quality]?.[currentLang] || farmerDetails.quality;
    const structuredParts = [
        locationInfo.mandal || farmerDetails.mandal,
        locationInfo.district || farmerDetails.district,
        locationInfo.state || farmerDetails.state
    ].filter(Boolean);
    const locDisplay =
        structuredParts.length > 0
            ? structuredParts.join(", ")
            : locationInfo.matchedHub
            ? `${locationInfo.matchedHub}`
            : `${farmerDetails.location} (${t("estDist")})`;

    document.getElementById("farmerSummary").innerHTML = `
        <div class="summary-item">
            <span class="summary-label">${escapeHtml(t("sumFarmer"))}</span>
            <span class="summary-value">${escapeHtml(farmerDetails.farmer)}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">${escapeHtml(t("sumCrop"))}</span>
            <span class="summary-value">${escapeHtml(cropLabel)} (${escapeHtml(cropProfile.perishability)})</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">${escapeHtml(t("sumQty"))}</span>
            <span class="summary-value">${Number(farmerDetails.quantity).toLocaleString("en-IN")} KG</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">${escapeHtml(t("sumQuality"))}</span>
            <span class="summary-value">${escapeHtml(qualityLabel)}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">${escapeHtml(t("sumLocation"))}</span>
            <span class="summary-value">${escapeHtml(locDisplay)}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">${escapeHtml(t("sumStorage"))}</span>
            <span class="summary-value">${farmerDetails.storage} ${escapeHtml(t("sumDays"))}</span>
        </div>
    `;

    const best = highlights.bestToday;
    const highPrice = highlights.highestPriceMandi;
    const closest = highlights.closestMandi;
    const tradeoffHtml =
        highPrice && highPrice.id !== best.id
            ? `<div class="ins-title">${escapeHtml(getMandiDisplayName(highPrice))}</div>
               <div class="ins-sub">₹${highPrice.pricePerKg}/kg · ${highPrice.distanceKm} km → ${formatINR(highPrice.netProfit)}</div>`
            : `<div class="ins-title">${escapeHtml(getMandiDisplayName(closest || best))}</div>
               <div class="ins-sub">${closest?.distanceKm ?? best.distanceKm} km · ${formatINR(closest?.netProfit ?? best.netProfit)}</div>`;

    document.getElementById("insightStrip").innerHTML = `
        <div class="insight-box highlight">
            <div class="ins-label">${escapeHtml(t("insBestProfit"))}</div>
            <div class="ins-title">${escapeHtml(getMandiDisplayName(best))}</div>
            <div class="ins-sub"><strong>${formatINR(best.netProfit)}</strong> · ${best.distanceKm} km · ₹${best.pricePerKg}/kg</div>
        </div>
        <div class="insight-box">
            <div class="ins-label">${escapeHtml(t("insTiming"))}</div>
            <div class="ins-title">${escapeHtml(
                timingAdvice.action === "WAIT"
                    ? t("insTimingWait", { d: timingAdvice.recommendedWaitDays })
                    : t("insTimingNow")
            )}</div>
            <div class="ins-sub">${
                timingAdvice.action === "WAIT"
                    ? `${escapeHtml(currentLang === "te" ? timingAdvice.recommendedMandiNameTe : timingAdvice.recommendedMandiName)} · +${formatINR(timingAdvice.extraGainVsToday)}`
                    : `${formatINR(timingAdvice.projectedNetProfit)}`
            }</div>
        </div>
        <div class="insight-box">
            <div class="ins-label">${escapeHtml(t("insTradeoff"))}</div>
            ${tradeoffHtml}
        </div>
    `;

    const timingEl = document.getElementById("timingSection");
    if (timingAdvice.options && timingAdvice.options.length > 1) {
        timingEl.hidden = false;
        const isWait = timingAdvice.action === "WAIT";
        const chipsHtml = timingAdvice.options
            .map((opt) => {
                const isBestDay = opt.waitDays === timingAdvice.recommendedWaitDays;
                const deltaClass = opt.diffVsSellToday >= 0 ? "delta-pos" : "delta-neg";
                const deltaText =
                    opt.waitDays === 0
                        ? "Baseline"
                        : `${opt.diffVsSellToday >= 0 ? "+" : ""}${formatINR(opt.diffVsSellToday)}`;
                return `
                    <div class="timing-chip ${isBestDay ? "best" : ""}">
                        <div class="day">${escapeHtml(opt.waitDays === 0 ? t("dayToday") : t("dayLabel", { d: opt.waitDays }))}</div>
                        <div class="val">${formatINR(opt.netProfit)}</div>
                        <div class="${deltaClass}">${escapeHtml(deltaText)}</div>
                        <div>${escapeHtml(t("spoilage"))}: ${opt.spoilagePct}%</div>
                    </div>
                `;
            })
            .join("");

        timingEl.innerHTML = `
            <div class="timing-title">
                <h3>${escapeHtml(t("timingHeading"))}</h3>
                <span class="timing-pill ${isWait ? "wait" : "sell"}">
                    ${escapeHtml(isWait ? t("waitPill", { d: timingAdvice.recommendedWaitDays }) : t("sellNowPill"))}
                </span>
            </div>
            <div class="timing-options">${chipsHtml}</div>
        `;
    } else {
        timingEl.hidden = true;
    }

    const maxProfit = Math.max(1, ...todayResults.map((m) => Math.abs(m.netProfit)));
    const visibleMandis = showAllMandisState ? todayResults : todayResults.slice(0, 4);

    const cardsHtml = visibleMandis
        .map((m, idx) => {
            const barWidth = m.netProfit > 0 ? Math.max(8, Math.round((m.netProfit / maxProfit) * 100)) : 4;
            const badgeHtml = (m.badges || [])
                .map((b) => {
                    if (b === "best_profit") return `<span class="tag tag-best">🏆 ${escapeHtml(t("badgeBest"))}</span>`;
                    if (b === "closest") return `<span class="tag tag-closest">📍 ${escapeHtml(t("badgeClosest"))}</span>`;
                    if (b === "highest_price") return `<span class="tag tag-price">💰 ${escapeHtml(t("badgeHighestPrice"))}</span>`;
                    return "";
                })
                .join("");

            return `
                <article class="market-card ${idx === 0 ? "best-market" : ""}">
                    <div class="market-card-head">
                        <div>
                            <h3>#${m.rank} ${escapeHtml(getMandiDisplayName(m))}</h3>
                            <p class="market-meta">${escapeHtml(m.city)}, ${escapeHtml(m.state)} · ${m.distanceKm} km${m.isDistanceEstimated ? " (~)" : ""} · ${escapeHtml(m.vehicleType)}</p>
                        </div>
                        <div class="profit-block">
                            <span class="net-label">${escapeHtml(t("netProfit"))}</span>
                            <span class="net-value">${formatINR(m.netProfit)}</span>
                            <span class="eff-price">${escapeHtml(t("effPrice"))}: ₹${m.effectivePricePerKg}</span>
                        </div>
                    </div>
                    ${badgeHtml ? `<div class="market-badges">${badgeHtml}</div>` : ""}
                    <div class="profit-bar-track"><div class="profit-bar-fill" style="width:${barWidth}%"></div></div>
                    <div class="cost-grid">
                        <div class="cost-cell">
                            <span>${escapeHtml(t("priceKg"))}</span>
                            <strong>₹${m.pricePerKg}/kg</strong>
                        </div>
                        <div class="cost-cell">
                            <span>${escapeHtml(t("grossRev"))}</span>
                            <strong>${formatINR(m.grossRevenue)}</strong>
                        </div>
                        <div class="cost-cell expense">
                            <span>${escapeHtml(t("transport"))}</span>
                            <strong>−${formatINR(m.transportCost)}</strong>
                        </div>
                        <div class="cost-cell expense">
                            <span>${escapeHtml(t("spoilage"))} (${m.spoilagePct}%)</span>
                            <strong>−${formatINR(m.spoilageLoss)}</strong>
                        </div>
                        <div class="cost-cell expense">
                            <span>${escapeHtml(t("marketFees"))}</span>
                            <strong>−${formatINR(m.marketFees)}</strong>
                        </div>
                        <div class="cost-cell expense">
                            <span>${escapeHtml(t("totalExp"))}</span>
                            <strong>−${formatINR(m.totalExpenses)}</strong>
                        </div>
                    </div>
                </article>
            `;
        })
        .join("");

    document.getElementById("resultContent").innerHTML = cardsHtml;

    const toggleBtn = document.getElementById("toggleAllMandisBtn");
    if (todayResults.length > 4) {
        toggleBtn.hidden = false;
        toggleBtn.textContent = showAllMandisState
            ? t("showTop")
            : t("showAll", { n: todayResults.length });
    } else {
        toggleBtn.hidden = true;
    }
}

function toggleAllMandis() {
    showAllMandisState = !showAllMandisState;
    if (currentAnalysis) renderAnalysis(currentAnalysis);
}

/* AI ADVISOR CHAT */
function renderQuickPromptChips() {
    const container = document.getElementById("quickPromptChips");
    if (!container) return;
    const prompts = I18N[currentLang].quickPrompts || [];
    container.innerHTML = prompts
        .map(
            (p) =>
                `<button type="button" class="prompt-chip" data-prompt="${escapeHtml(p)}">${escapeHtml(p)}</button>`
        )
        .join("");
    container.querySelectorAll(".prompt-chip").forEach((btn) => {
        btn.addEventListener("click", () => {
            sendAdvisorChat(btn.getAttribute("data-prompt"));
        });
    });
}

function updateAdvisorSourceBadge(aiSource) {
    const badge = document.getElementById("advisorSourceBadge");
    if (!badge) return;
    if (aiSource === "gemini") {
        badge.textContent = t("geminiBadge");
    } else if (aiSource === "fallback") {
        badge.textContent = t("fallbackBadge");
    } else {
        badge.textContent = t("readyBadge");
    }
}

function renderChatMessages() {
    const container = document.getElementById("chatMessages");
    if (!container) return;

    if (chatHistory.length === 0 && !isAdvisorBusy) {
        container.innerHTML = `<div class="chat-empty">${escapeHtml(t("chatEmpty"))}</div>`;
        return;
    }

    const html = chatHistory
        .map((msg) => {
            if (msg.role === "user") {
                return `<div class="chat-bubble user">${escapeHtml(msg.text)}</div>`;
            }
            const sourceLabel =
                msg.aiSource === "gemini"
                    ? `${t("geminiBadge")} · ${t("simulatedBadge")}`
                    : `${t("fallbackBadge")} · ${t("simulatedBadge")}`;
            return `
                <div class="chat-bubble assistant">
                    <div>${formatSafeMarkdown(msg.text)}</div>
                    <span class="bubble-meta">${escapeHtml(sourceLabel)}</span>
                </div>
            `;
        })
        .join("");

    const loadingHtml = isAdvisorBusy
        ? `<div class="chat-bubble assistant loading">${escapeHtml(t("thinking"))}</div>`
        : "";

    container.innerHTML = html + loadingHtml;
    container.scrollTop = container.scrollHeight;
}

function setAdvisorBusy(busy) {
    isAdvisorBusy = busy;
    const askBtn = document.getElementById("askAI");
    const sendBtn = document.getElementById("sendChatBtn");
    const chatInput = document.getElementById("chatInput");
    if (askBtn) {
        askBtn.disabled = busy;
        askBtn.textContent = busy ? t("thinking") : t("getAiRec");
    }
    if (sendBtn) sendBtn.disabled = busy;
    if (chatInput) chatInput.disabled = busy;
    document.querySelectorAll(".prompt-chip").forEach((c) => {
        c.disabled = busy;
    });
    renderChatMessages();
}

async function requestInitialRecommendation() {
    if (!currentFarmerDetails || isAdvisorBusy) return;
    setAdvisorBusy(true);

    try {
        const res = await fetch(`${API_BASE_URL}/api/recommendation`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                farmerDetails: currentFarmerDetails,
                language: currentLang
            })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Recommendation failed");

        chatHistory.push({
            role: "assistant",
            text: data.recommendation,
            aiSource: data.aiSource || "gemini"
        });
        updateAdvisorSourceBadge(data.aiSource);
    } catch (error) {
        chatHistory.push({
            role: "assistant",
            text: `Unable to reach the AgriGuide backend (${error.message}). Please make sure the server is running on http://localhost:5000.`,
            aiSource: "fallback"
        });
        updateAdvisorSourceBadge("fallback");
    } finally {
        setAdvisorBusy(false);
    }
}

async function sendAdvisorChat(text) {
    const trimmed = String(text || "").trim();
    if (!trimmed || !currentFarmerDetails || isAdvisorBusy) return;

    const historyForRequest = chatHistory.map((m) => ({
        role: m.role,
        text: m.text
    }));

    chatHistory.push({ role: "user", text: trimmed });
    const input = document.getElementById("chatInput");
    if (input) input.value = "";
    setAdvisorBusy(true);

    try {
        const preferredLanguage = /[\u0C00-\u0C7F]/.test(trimmed)
            ? "te"
            : currentLang === "te"
            ? "te"
            : "auto";

        const res = await fetch(`${API_BASE_URL}/api/advisor/chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                message: trimmed,
                language: preferredLanguage,
                farmerDetails: currentFarmerDetails,
                history: historyForRequest
            })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Advisor chat failed");

        chatHistory.push({
            role: "assistant",
            text: data.reply,
            aiSource: data.aiSource || "gemini"
        });
        updateAdvisorSourceBadge(data.aiSource);
    } catch (error) {
        chatHistory.push({
            role: "assistant",
            text: `Unable to contact AgriGuide Advisor (${error.message}). Make sure the backend server is running at http://localhost:5000.`,
            aiSource: "fallback"
        });
        updateAdvisorSourceBadge("fallback");
    } finally {
        setAdvisorBusy(false);
    }
}

/* EVENT LISTENERS */
document.getElementById("cropForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const errorEl = document.getElementById("formError");
    const submitBtn = document.getElementById("submitFormBtn");
    errorEl.hidden = true;
    closeAllDropdowns();

    const cropVal = document.getElementById("cropName").value;
    if (!cropVal || !catalogCrops[cropVal]) {
        errorEl.textContent = t("cropRequiredError");
        errorEl.hidden = false;
        document.getElementById("cropDropdown")?.scrollIntoView({ behavior: "smooth", block: "center" });
        cropDropdownCtrl?.focusTrigger();
        return;
    }

    const stateCode = document.getElementById("stateSelect").value;
    if (!stateCode || !allStatesData.some((s) => s.code === stateCode)) {
        errorEl.textContent = t("stateRequiredError");
        errorEl.hidden = false;
        document.getElementById("stateDropdown")?.scrollIntoView({ behavior: "smooth", block: "center" });
        stateDropdownCtrl?.focusTrigger();
        return;
    }

    const stateObj = allStatesData.find((s) => s.code === stateCode);
    const district = document.getElementById("districtSelect").value;
    if (!district || !stateObj?.districts?.some((d) => d.name === district)) {
        errorEl.textContent = t("districtRequiredError");
        errorEl.hidden = false;
        document.getElementById("districtDropdown")?.scrollIntoView({ behavior: "smooth", block: "center" });
        districtDropdownCtrl?.focusTrigger();
        return;
    }

    const distObj = stateObj.districts.find((d) => d.name === district);
    const mandal = document.getElementById("mandalInput").value;
    if (!mandal || !distObj?.mandals?.includes(mandal)) {
        errorEl.textContent = t("mandalRequiredError");
        errorEl.hidden = false;
        document.getElementById("mandalDropdown")?.scrollIntoView({ behavior: "smooth", block: "center" });
        mandalDropdownCtrl?.focusTrigger();
        return;
    }

    const farmerDetails = {
        farmer: document.getElementById("farmerName").value.trim(),
        crop: cropVal,
        quantity: Number(document.getElementById("quantity").value),
        quality: document.getElementById("quality").value,
        state: stateCode,
        district,
        mandal,
        location: [mandal, district, stateCode].filter(Boolean).join(", "),
        storage: Number(document.getElementById("storage").value)
    };

    submitBtn.disabled = true;
    submitBtn.textContent = t("calculating");

    try {
        const res = await fetch(`${API_BASE_URL}/api/compare`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ farmerDetails })
        });
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.error || "Failed to compare markets.");
        }

        currentFarmerDetails = data.farmerDetails;
        currentAnalysis = data;
        showAllMandisState = false;
        chatHistory = [];
        updateAdvisorSourceBadge(null);

        renderAnalysis(data);
        renderChatMessages();
        showScreen("marketResults");
    } catch (error) {
        errorEl.textContent = error.message;
        errorEl.hidden = false;
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = t("findBestMarket");
    }
});

document.getElementById("askAI").addEventListener("click", requestInitialRecommendation);

document.getElementById("advisorChatForm").addEventListener("submit", (event) => {
    event.preventDefault();
    sendAdvisorChat(document.getElementById("chatInput").value);
});

/* INIT */
initFormDropdowns();
applyTranslations();
loadCatalogAndLocations();

// Sync screen with initial URL hash and browser Back/Forward navigation
function syncScreenFromHash() {
    const targetScreen = HASH_TO_SCREEN[window.location.hash];
    if (targetScreen) {
        if (targetScreen === "fruitsPage") renderCategoryPage("fruits");
        if (targetScreen === "vegetablesPage") renderCategoryPage("vegetables");
        if (targetScreen === "spicesPage") renderCategoryPage("spices");
        showScreen(targetScreen, { updateHash: false });
    }
}
window.addEventListener("hashchange", syncScreenFromHash);
if (window.location.hash && HASH_TO_SCREEN[window.location.hash]) {
    syncScreenFromHash();
}
