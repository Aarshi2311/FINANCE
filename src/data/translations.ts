export type Language = 'en' | 'hi' | 'ta' | 'mr';

export interface TranslationDict {
  // Navigation & General
  brandName: string;
  dashboard: string;
  transfer: string;
  savings: string;
  schemes: string;
  learn: string;
  rewards: string;
  settings: string;
  logout: string;
  back: string;
  loading: string;
  success: string;
  confirm: string;
  cancel: string;
  retry: string;
  offlineMode: string;
  offlineWarning: string;
  languageSelect: string;
  accessibilityMode: string;
  
  // Landing Page
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  heroCtaAlt: string;
  trustedBy: string;
  heroSupportTag: string;
  benefit1Title: string;
  benefit1Desc: string;
  benefit2Title: string;
  benefit2Desc: string;
  benefit3Title: string;
  benefit3Desc: string;
  benefit4Title: string;
  benefit4Desc: string;
  stat1Num: string;
  stat1Label: string;
  stat2Num: string;
  stat2Label: string;
  stat3Num: string;
  stat3Label: string;
  
  // Auth Page
  authTitle: string;
  authSubtitle: string;
  phoneLabel: string;
  phonePlaceholder: string;
  sendOtp: string;
  otpLabel: string;
  otpPlaceholder: string;
  verifyOtp: string;
  mockSmsAlert: string;
  loginSuccess: string;

  // Dashboard Page
  welcomeUser: string;
  totalBalance: string;
  quickActions: string;
  healthScore: string;
  healthScoreDesc: string;
  recentTransactions: string;
  noTransactions: string;
  viewAllPassbook: string;
  securityTipTitle: string;
  securityTips: string[];
  
  // Money Transfer Page
  transferTitle: string;
  sendToPhone: string;
  recipientPhone: string;
  amountLabel: string;
  amountPlaceholder: string;
  slideConfirm: string;
  qrCodeScan: string;
  scanDescription: string;
  scannerSimulate: string;
  closeScanner: string;
  recentContacts: string;
  transferSuccess: string;
  insufficientFunds: string;
  invalidAmount: string;
  invalidPhone: string;
  miniStatement: string;

  // Savings Page
  savingsTitle: string;
  savingsSubtitle: string;
  activeGoals: string;
  createGoal: string;
  goalNamePlaceholder: string;
  goalTargetPlaceholder: string;
  addSavings: string;
  savingGrowthTip: string;
  microInvestments: string;
  investGold: string;
  investBonds: string;
  investAction: string;
  investSuccess: string;

  // Government Schemes Page
  schemesTitle: string;
  schemesSubtitle: string;
  searchSchemes: string;
  allCategories: string;
  categoryAgri: string;
  categoryPension: string;
  categoryHealth: string;
  categoryEducation: string;
  checkEligibility: string;
  eligibilityQuestion: string;
  eligibleResult: string;
  notEligibleResult: string;
  applyNow: string;

  // Learning Page
  learnTitle: string;
  learnSubtitle: string;
  quizSection: string;
  startQuiz: string;
  scoreText: string;
  safetyLessonTitle: string;
  safetyLessonDesc: string;
  unlockedBadges: string;

  // Rewards Page
  rewardsTitle: string;
  rewardsSubtitle: string;
  scratchCardTitle: string;
  scratchCardInstructions: string;
  cardScratched: string;
  claimReward: string;
  myAchievements: string;
  
  // Voice Assistant
  voiceWelcome: string;
  voiceListening: string;
  voiceError: string;
  voiceHelpList: string;
}

export const translations: Record<Language, TranslationDict> = {
  en: {
    brandName: "Samriddhi",
    dashboard: "My Account",
    transfer: "Send Money",
    savings: "My Savings",
    schemes: "Govt Schemes",
    learn: "Learn & Win",
    rewards: "Rewards",
    settings: "Settings",
    logout: "Sign Out",
    back: "Back",
    loading: "Loading...",
    success: "Success!",
    confirm: "Confirm",
    cancel: "Cancel",
    retry: "Try Again",
    offlineMode: "Offline Mode Active",
    offlineWarning: "No internet. You can view balances and queued payments. We will sync when reconnected.",
    languageSelect: "Choose Language",
    accessibilityMode: "Accessibility Tools",
    
    heroTitle: "Simple, Secure Banking for Rural India",
    heroSubtitle: "Save money, send payments, and learn digital finance with Hindi, Tamil, and Marathi voice assistance. Built for first-time users.",
    heroCta: "Open Account Free",
    heroCtaAlt: "See How it Works",
    trustedBy: "Empowering 50,000+ village families",
    heroSupportTag: "Learn digital finance with trusted guidance",
    benefit1Title: "Voice Guidance",
    benefit1Desc: "Tap the mascot 'Seva' at any time to hear pages spoken in your local language.",
    benefit2Title: "Offline Payments",
    benefit2Desc: "Initiate payments even without active cellular coverage; they queue safely.",
    benefit3Title: "Visual Savings",
    benefit3Desc: "Watch your savings grow like a village crop. Earn bonus coins as you save.",
    benefit4Title: "Simple Passbook",
    benefit4Desc: "No complex bank statements. Simple visual icons for money in and money out.",
    stat1Num: "₹10Cr+",
    stat1Label: "Rural Savings Managed",
    stat2Num: "99.9%",
    stat2Label: "Uptime Offline-ready",
    stat3Num: "4.8★",
    stat3Label: "Mascot Seva Rating",
    
    authTitle: "Welcome to Samriddhi",
    authSubtitle: "Enter your phone number to receive a 4-digit verification code.",
    phoneLabel: "Phone Number",
    phonePlaceholder: "Enter 10-digit number",
    sendOtp: "Get OTP Verification Code",
    otpLabel: "Verification Code (OTP)",
    otpPlaceholder: "Enter 4-digit OTP",
    verifyOtp: "Sign In",
    mockSmsAlert: "Mock SMS received: Your Samriddhi OTP is ",
    loginSuccess: "Logged in successfully!",

    welcomeUser: "Namaste, Ramesh Ji",
    totalBalance: "Total Balance",
    quickActions: "Quick Actions",
    healthScore: "Financial Health Score",
    healthScoreDesc: "Excellent! You saved ₹800 this month.",
    recentTransactions: "Recent Activity (Passbook)",
    noTransactions: "No transactions yet.",
    viewAllPassbook: "View Digital Passbook",
    securityTipTitle: "Today's Safety Tip",
    securityTips: [
      "Never share your OTP code or PIN with anyone, even bank officers.",
      "Always look for the green verified symbol when doing UPI transactions.",
      "Check your balance after sending money to confirm the correct amount."
    ],
    
    transferTitle: "Send Money Safely",
    sendToPhone: "Send to Phone Number",
    recipientPhone: "Recipient's Mobile Number",
    amountLabel: "Amount to Send (₹)",
    amountPlaceholder: "Enter amount, e.g. 500",
    slideConfirm: "Slide right to pay securely",
    qrCodeScan: "Scan QR Code",
    scanDescription: "Align the bank's QR code inside the green scanner frame.",
    scannerSimulate: "Simulate Scanning QR (Tap to Mock)",
    closeScanner: "Close Camera Scanner",
    recentContacts: "Frequent Contacts",
    transferSuccess: "Payment of ₹{amount} sent successfully to {recipient}!",
    insufficientFunds: "Insufficient balance to send this amount.",
    invalidAmount: "Please enter a valid amount greater than zero.",
    invalidPhone: "Please enter a valid 10-digit phone number.",
    miniStatement: "Mini Statement",

    savingsTitle: "Grow Your Money",
    savingsSubtitle: "Save money step-by-step for a better tomorrow. Your money grows safely.",
    activeGoals: "Your Savings Plants",
    createGoal: "Plant a New Savings Goal",
    goalNamePlaceholder: "Goal Name (e.g. Tractor, Kid's Schooling)",
    goalTargetPlaceholder: "Target Amount (₹)",
    addSavings: "Pour Money to Grow Plant",
    savingGrowthTip: "Keep saving! Tending to your savings weekly earns you 50 bonus gold coins.",
    microInvestments: "Micro-Investments",
    investGold: "Digital Gold (₹10 minimum)",
    investBonds: "Govt Crop Bonds (₹100 minimum)",
    investAction: "Invest Now",
    investSuccess: "Successfully invested ₹{amount} in {type}!",

    schemesTitle: "Government Schemes",
    schemesSubtitle: "Find government financial support tailored for your village farm and family.",
    searchSchemes: "Search scheme by name or crop type...",
    allCategories: "All Services",
    categoryAgri: "Farming & Seeds",
    categoryPension: "Elder Pension",
    categoryHealth: "Medical Cover",
    categoryEducation: "Student Subsidy",
    checkEligibility: "Am I Eligible? Check in 30 Seconds",
    eligibilityQuestion: "Are you a small-scale farmer with under 2 hectares of agricultural land?",
    eligibleResult: "Congratulations! You are eligible for PM-KISAN. Click below to apply.",
    notEligibleResult: "You do not meet current land limits, but you are eligible for Crop Insurance Schemes.",
    applyNow: "One-Click Apply (Simulated)",

    learnTitle: "Financial Learning Academy",
    learnSubtitle: "Play quizzes, learn safe digital banking habits, and earn cashbacks.",
    quizSection: "Today's Safety Quiz",
    startQuiz: "Start Quiz",
    scoreText: "Your Learning Score",
    safetyLessonTitle: "Safe Digital Banking Rules",
    safetyLessonDesc: "Keep your money safe with these visual guidelines.",
    unlockedBadges: "Unlocked Badges",

    rewardsTitle: "Scratch & Win Coins",
    rewardsSubtitle: "Every time you save or complete learning quizzes, you earn golden scratch cards.",
    scratchCardTitle: "Golden Scratch Card",
    scratchCardInstructions: "Hold and swipe over the gold surface to reveal your cashback reward!",
    cardScratched: "You won {amount} Rewards Coins!",
    claimReward: "Claim Coins to Wallet",
    myAchievements: "Your Achievements",
    
    voiceWelcome: "Namaste! I am Seva, your audio assistant. Say 'Dashboard', 'Transfer', or 'Help'. How can I guide you today?",
    voiceListening: "Listening... Speak your command now.",
    voiceError: "Sorry, I did not catch that. Please speak clearly or try clicking a shortcut below.",
    voiceHelpList: "Try saying: 'Check Balance', 'Send Money', 'Open Savings', or 'English/Hindi/Tamil/Marathi'."
  },
  hi: {
    brandName: "समृद्धि",
    dashboard: "मेरा खाता",
    transfer: "पैसे भेजें",
    savings: "मेरी बचत",
    schemes: "सरकारी योजनाएं",
    learn: "सीखें और जीतें",
    rewards: "पुरस्कार",
    settings: "सेटिंग्स",
    logout: "लॉग आउट",
    back: "पीछे जाएं",
    loading: "लोड हो रहा है...",
    success: "सफलतापूर्वक!",
    confirm: "पुष्टि करें",
    cancel: "रद्द करें",
    retry: "फिर कोशिश करें",
    offlineMode: "ऑफलाइन मोड सक्रिय",
    offlineWarning: "इंटरनेट कनेक्ट नहीं है। आप शेष राशि देख सकते हैं। कनेक्शन आने पर पैसे भेज दिए जाएंगे।",
    languageSelect: "भाषा चुनें",
    accessibilityMode: "सुगमता (एक्सेसिबिलिटी) उपकरण",
    
    heroTitle: "ग्रामीण भारत के लिए सरल और सुरक्षित बैंकिंग",
    heroSubtitle: "पैसे बचाएं, भुगतान करें और हिंदी, तमिल और मराठी आवाज मार्गदर्शन के साथ डिजिटल फाइनेंस सीखें। पहली बार उपयोग करने वालों के लिए विशेष रूप से निर्मित।",
    heroCta: "निःशुल्क खाता खोलें",
    heroCtaAlt: "काम कैसे करता है देखें",
    trustedBy: "५०,०००+ ग्रामीण परिवारों का भरोसा",
    heroSupportTag: "विश्वसनीय मार्गदर्शन के साथ डिजिटल वित्त सीखें",
    benefit1Title: "आवाज मार्गदर्शन",
    benefit1Desc: "स्थानीय भाषा में बात सुनने के लिए कभी भी सहायक 'सेवा' पर टैप करें।",
    benefit2Title: "ऑफलाइन भुगतान",
    benefit2Desc: "बिना इंटरनेट के भी भुगतान शुरू करें; यह सुरक्षित रूप से कतारबद्ध हो जाता है।",
    benefit3Title: "बचत का पौधा",
    benefit3Desc: "अपनी बचत को फसल की तरह बढ़ते देखें और हर बचत पर अतिरिक्त सिक्के पाएं।",
    benefit4Title: "सरल पासबुक",
    benefit4Desc: "कोई कठिन खाता विवरण नहीं। पैसे के आने-जाने के लिए आसान चित्र संकेत।",
    stat1Num: "₹१० करोड़+",
    stat1Label: "ग्रामीण बचत का प्रबंधन",
    stat2Num: "९९.९%",
    stat2Label: "ऑफलाइन चालू रहने का समय",
    stat3Num: "४.८★",
    stat3Label: "सहायक सेवा रेटिंग",
    
    authTitle: "समृद्धि में आपका स्वागत है",
    authSubtitle: "४-अंकों का सत्यापन कोड प्राप्त करने के लिए अपना फोन नंबर दर्ज करें।",
    phoneLabel: "फोन नंबर",
    phonePlaceholder: "१०-अंकों का नंबर दर्ज करें",
    sendOtp: "ओटीपी कोड प्राप्त करें",
    otpLabel: "सत्यापन कोड (ओटीपी)",
    otpPlaceholder: "४-अंकों का ओटीपी दर्ज करें",
    verifyOtp: "साइन इन करें",
    mockSmsAlert: "मॉक एसएमएस: आपका समृद्धि ओटीपी है ",
    loginSuccess: "सफलतापूर्वक लॉगिन हो गया!",

    welcomeUser: "नमस्ते, रमेश जी",
    totalBalance: "कुल जमा राशि",
    quickActions: "त्वरित सेवा",
    healthScore: "वित्तीय स्वास्थ्य स्कोर",
    healthScoreDesc: "बहुत बढ़िया! आपने इस महीने ₹८०० बचाए हैं।",
    recentTransactions: "हाल के लेनदेन (पासबुक)",
    noTransactions: "अभी तक कोई लेनदेन नहीं हुआ है।",
    viewAllPassbook: "डिजिटल पासबुक देखें",
    securityTipTitle: "आज की सुरक्षा सलाह",
    securityTips: [
      "अपना ओटीपी या पिन कभी किसी के साथ साझा न करें, बैंक अधिकारियों के साथ भी नहीं।",
      "यूपीआई लेनदेन करते समय हमेशा हरे रंग के सत्यापित निशान को देखें।",
      "पैसे भेजने के बाद सही राशि की पुष्टि करने के लिए शेष राशि की जांच करें।"
    ],
    
    transferTitle: "सुरक्षित पैसे भेजें",
    sendToPhone: "मोबाइल नंबर पर भेजें",
    recipientPhone: "प्राप्तकर्ता का मोबाइल नंबर",
    amountLabel: "भेजने की राशि (₹)",
    amountPlaceholder: "राशि दर्ज करें, जैसे: ५००",
    slideConfirm: "सुरक्षित भुगतान के लिए दाईं ओर स्लाइड करें",
    qrCodeScan: "क्यूआर कोड स्कैन करें",
    scanDescription: "बैंक के क्यूआर कोड को हरे स्कैनर फ्रेम के भीतर लाएं।",
    scannerSimulate: "स्कैनिंग का अनुकरण करें (मॉक करने के लिए दबाएं)",
    closeScanner: "कैमरा स्कैनर बंद करें",
    recentContacts: "अक्सर बात करने वाले",
    transferSuccess: "₹{amount} का भुगतान सफलतापूर्वक {recipient} को भेज दिया गया है!",
    insufficientFunds: "इस राशि को भेजने के लिए अपर्याप्त शेष राशि है।",
    invalidAmount: "कृपया शून्य से अधिक मान्य राशि दर्ज करें।",
    invalidPhone: "कृपया एक मान्य १०-अंकों का फोन नंबर दर्ज करें।",
    miniStatement: "छोटा खाता विवरण",

    savingsTitle: "अपना पैसा बढ़ाएं",
    savingsSubtitle: "कल को बेहतर बनाने के लिए कदम-दर-कदम बचत करें। आपका पैसा सुरक्षित रूप से बढ़ता है।",
    activeGoals: "आपके बचत के पौधे",
    createGoal: "नया बचत का लक्ष्य बोएं",
    goalNamePlaceholder: "लक्ष्य का नाम (जैसे: ट्रैक्टर, बच्चों की पढ़ाई)",
    goalTargetPlaceholder: "लक्ष्य राशि (₹)",
    addSavings: "पौधे को बढ़ाने के लिए पैसा डालें",
    savingGrowthTip: "बचत करते रहें! हर हफ्ते बचत करने पर आपको ५० बोनस सोने के सिक्के मिलते हैं।",
    microInvestments: "सूक्ष्म-निवेश (स्मॉल इन्वेस्ट)",
    investGold: "डिजिटल सोना (न्यूनतम ₹१०)",
    investBonds: "सरकारी फसल बांड (न्यूनतम ₹१००)",
    investAction: "अभी निवेश करें",
    investSuccess: "{type} में ₹{amount} का सफलतापूर्वक निवेश किया गया!",

    schemesTitle: "सरकारी योजनाएं",
    schemesSubtitle: "अपने गांव के खेत और परिवार के लिए अनुकूल सरकारी वित्तीय सहायता खोजें।",
    searchSchemes: "योजना का नाम या फसल का प्रकार खोजें...",
    allCategories: "सभी सेवाएं",
    categoryAgri: "खेती और बीज",
    categoryPension: "बुजुर्ग पेंशन",
    categoryHealth: "चिकित्सा सुरक्षा",
    categoryEducation: "छात्र छात्रवृत्ति",
    checkEligibility: "क्या मैं पात्र हूँ? ३० सेकंड में जांचें",
    eligibilityQuestion: "क्या आप २ हेक्टेयर से कम कृषि भूमि वाले छोटे किसान हैं?",
    eligibleResult: "बधाई हो! आप पीएम-किसान के लिए पात्र हैं। आवेदन करने के लिए नीचे क्लिक करें।",
    notEligibleResult: "आप भूमि सीमा को पूरा नहीं करते हैं, लेकिन फसल बीमा योजना के पात्र हैं।",
    applyNow: "एक-क्लिक आवेदन (अनुकरण)",

    learnTitle: "वित्तीय शिक्षा अकादमी",
    learnSubtitle: "क्विज खेलें, सुरक्षित बैंकिंग आदतें सीखें, और कैशबैक जीतें।",
    quizSection: "आज की सुरक्षा प्रश्नोत्तरी",
    startQuiz: "क्विज शुरू करें",
    scoreText: "आपका शिक्षा स्कोर",
    safetyLessonTitle: "सुरक्षित डिजिटल बैंकिंग नियम",
    safetyLessonDesc: "इन दृश्यात्मक नियमों के साथ अपने पैसे को सुरक्षित रखें।",
    unlockedBadges: "अनलॉक किए गए बैज",

    rewardsTitle: "स्क्रैच करें और सिक्के जीतें",
    rewardsSubtitle: "जब भी आप बचत करते हैं या क्विज पूरी करते हैं, आप सोने के स्क्रैच कार्ड जीतते हैं।",
    scratchCardTitle: "स्वर्ण स्क्रैच कार्ड",
    scratchCardInstructions: "कैशबैक ईनाम देखने के लिए सोने की परत पर अपनी उंगली घुमाएं!",
    cardScratched: "आपने {amount} इनाम के सिक्के जीते हैं!",
    claimReward: "सिक्कों को बटुए में जोड़ें",
    myAchievements: "आपकी उपलब्धियां",
    
    voiceWelcome: "नमस्ते! मैं आपकी आवाज सहायक 'सेवा' हूँ। 'खाता', 'पैसे भेजें', या 'मदद' बोलें। मैं आपकी क्या सेवा कर सकती हूँ?",
    voiceListening: "सुन रही हूँ... अपना आदेश बोलें।",
    voiceError: "क्षमा करें, मैं समझ नहीं पाई। कृपया स्पष्ट बोलें या नीचे दिए गए बटन पर टैप करें।",
    voiceHelpList: "बोलने की कोशिश करें: 'बैलेंस जांचें', 'पैसे भेजें', 'मेरी बचत खोलें', या 'हिंदी/अंग्रेजी/तमिल/मराठी'।"
  },
  ta: {
    brandName: "சமிருத்தி",
    dashboard: "எனது கணக்கு",
    transfer: "பணம் அனுப்ப",
    savings: "சேமிப்பு",
    schemes: "அரசு திட்டங்கள்",
    learn: "கற்று வெல்க",
    rewards: "பரிசுகள்",
    settings: "அமைப்புகள்",
    logout: "வெளியேறு",
    back: "பின்னால்",
    loading: "ஏற்றப்படுகிறது...",
    success: "வெற்றி!",
    confirm: "உறுதிசெய்",
    cancel: "ரத்துசெய்",
    retry: "மீண்டும் முயல்க",
    offlineMode: "ஆஃப்லைன் பயன்முறை",
    offlineWarning: "இணையம் இல்லை. நீங்கள் இருப்பைச் சரிபார்க்கலாம். இணையம் வந்ததும் பணம் அனுப்பப்படும்.",
    languageSelect: "மொழியைத் தேர்ந்தெடுக்கவும்",
    accessibilityMode: "அணுகல்தன்மை கருவிகள்",
    
    heroTitle: "கிராமப்புற மக்களுக்கான எளிய, பாதுகாப்பான வங்கிச் சேவை",
    heroSubtitle: "தமிழ், இந்தி மற்றும் மராத்தி குரல் வழிகாட்டுதலுடன் டிஜிட்டல் நிதி கற்றுக் கொள்ளுங்கள். முதன்முறை பயனர்களுக்காக உருவாக்கப்பட்டது.",
    heroCta: "கணக்கைத் தொடங்குக",
    heroCtaAlt: "செயல்பாட்டைப் பார்க்கவும்",
    trustedBy: "50,000+ கிராமப்புற குடும்பங்களின் நம்பிக்கை",
    heroSupportTag: "நம்பகமான வழிகாட்டுதலுடன் டிஜிட்டல் நிதியைக் கற்றுக்கொள்ளுங்கள்",
    benefit1Title: "குரல் வழிகாட்டுதல்",
    benefit1Desc: "உள்ளூர் மொழியில் கேட்க 'சேவா' என்ற உதவியாளர் பொத்தானை எப்போது வேண்டுமானாலும் தட்டவும்.",
    benefit2Title: "ஆஃப்லைன் கட்டணம்",
    benefit2Desc: "இணையம் இல்லாமலும் பணப் பரிவர்த்தனையைத் தொடங்கலாம்; அது பாதுகாப்பாக வரிசையாகும்.",
    benefit3Title: "சேமிப்புச் செடி",
    benefit3Desc: "உங்கள் சேமிப்பை ஒரு செடியைப் போல வளர்த்து, கூடுதல் தங்க நாணயங்களை வெல்லுங்கள்.",
    benefit4Title: "எளிய பாஸ்புக்",
    benefit4Desc: "கடினமான வங்கி அறிக்கைகள் இல்லை. பணம் வந்துபோவதைக் காட்டும் எளிய படங்கள்.",
    stat1Num: "₹10 கோடி+",
    stat1Label: "கிராமப்புற சேமிப்பு",
    stat2Num: "99.9%",
    stat2Label: "இயக்க நேரம் (ஆஃப்லைன்)",
    stat3Num: "4.8★",
    stat3Label: "சேவா உதவியாளர் மதிப்பீடு",
    
    authTitle: "சமிருத்திக்கு வரவேற்கிறோம்",
    authSubtitle: "4 இலக்க சரிபார்ப்புக் குறியீட்டைப் பெற உங்கள் தொலைபேசி எண்ணை உள்ளிடவும்.",
    phoneLabel: "தொலைபேசி எண்",
    phonePlaceholder: "10 இலக்க எண்ணை உள்ளிடவும்",
    sendOtp: "OTP குறியீட்டைப் பெறுக",
    otpLabel: "சரிபார்ப்புக் குறியீடு (OTP)",
    otpPlaceholder: "4 இலக்க OTP ஐ உள்ளிடவும்",
    verifyOtp: "உள்நுழைக",
    mockSmsAlert: "போலி SMS பெறப்பட்டது: உங்களது சமிருத்தி OTP எண் ",
    loginSuccess: "வெற்றிகரமாக உள்நுழைந்தீர்கள்!",

    welcomeUser: "வணக்கம், ரமேஷ் ஜி",
    totalBalance: "மொத்த இருப்பு",
    quickActions: "விரைவுச் செயல்கள்",
    healthScore: "நிதி ஆரோக்கிய மதிப்பெண்",
    healthScoreDesc: "அருமை! இந்த மாதத்தில் ₹800 சேமித்துள்ளீர்கள்.",
    recentTransactions: "சமீபத்திய பரிவர்த்தனைகள் (பாஸ்புக்)",
    noTransactions: "இதுவரை பரிவர்த்தனைகள் இல்லை.",
    viewAllPassbook: "டிஜிட்டல் பாஸ்புக்கை பார்க்க",
    securityTipTitle: "இன்றைய பாதுகாப்பு குறிப்பு",
    securityTips: [
      "உங்களது OTP அல்லது PIN எண்ணை யாருக்கும் பகிர வேண்டாம், வங்கி அதிகாரிகளுக்கும் கூட.",
      "UPI பரிவர்த்தனை செய்யும்போது எப்போதும் பச்சை சரிபார்ப்பு குறியீட்டைப் பார்க்கவும்.",
      "பணம் அனுப்பிய பிறகு சரியான தொகை சென்றுள்ளதா என இருப்பை சரிபார்க்கவும்."
    ],
    
    transferTitle: "பாதுகாப்பாக பணம் அனுப்ப",
    sendToPhone: "கைபேசி எண்ணுக்கு அனுப்ப",
    recipientPhone: "பெறுநரின் கைபேசி எண்",
    amountLabel: "அனுப்ப வேண்டிய தொகை (₹)",
    amountPlaceholder: "தொகையை உள்ளிடவும், எ.கா. 500",
    slideConfirm: "பாதுகாப்பான கட்டணத்திற்கு வலப்பக்கம் ஸ்லைடு செய்யவும்",
    qrCodeScan: "QR குறியீட்டை ஸ்கேன் செய்ய",
    scanDescription: "வங்கியின் QR குறியீட்டை பச்சை நிற சட்டத்திற்குள் கொண்டு வாருங்கள்.",
    scannerSimulate: "ஸ்கேன் செய்வதைப் போலி செய்க (தட்டவும்)",
    closeScanner: "கேமராவை மூடு",
    recentContacts: "அடிக்கடி தொடர்பு கொள்பவர்கள்",
    transferSuccess: "₹{amount} தொகை {recipient} என்பவருக்கு வெற்றிகரமாக அனுப்பப்பட்டது!",
    insufficientFunds: "பணம் அனுப்ப உங்களிடம் போதுமான இருப்பு இல்லை.",
    invalidAmount: "பூஜ்ஜியத்தை விட அதிகமான சரியான தொகையை உள்ளிடவும்.",
    invalidPhone: "சரியான 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்.",
    miniStatement: "குறு அறிக்கை",

    savingsTitle: "உங்கள் பணத்தை வளர்க்க",
    savingsSubtitle: "சிறந்த எதிர்காலத்திற்காகப் படிப்படியாகச் சேமிக்கவும். உங்கள் பணம் பாதுகாப்பாக வளரும்.",
    activeGoals: "உங்கள் சேமிப்பு செடிகள்",
    createGoal: "புதிய சேமிப்பு செடியை நடவும்",
    goalNamePlaceholder: "இலக்கின் பெயர் (எ.கா. டிராக்டர், குழந்தைகளின் படிப்பு)",
    goalTargetPlaceholder: "இலக்குத் தொகை (₹)",
    addSavings: "செடியை வளர்க்க பணம் ஊற்றவும்",
    savingGrowthTip: "தொடர்ந்து சேமியுங்கள்! ஒவ்வொரு வாரமும் சேமித்தால் உங்களுக்கு 50 போனஸ் நாணயங்கள் கிடைக்கும்.",
    microInvestments: "சிறு முதலீடுகள்",
    investGold: "டிஜிட்டல் தங்கம் (குறைந்தபட்சம் ₹10)",
    investBonds: "அரசு பயிர் பத்திரங்கள் (குறைந்தபட்சம் ₹100)",
    investAction: "இப்போदे முதலீடு செய்",
    investSuccess: "{type}-ல் ₹{amount} வெற்றிகரமாக முதலீடு செய்யப்பட்டது!",

    schemesTitle: "அரசு திட்டங்கள்",
    schemesSubtitle: "உங்கள் கிராம விவசாயத்திற்கும் குடும்பத்திற்கும் ஏற்ற அரசு நிதி உதவிகளைக் கண்டறியவும்.",
    searchSchemes: "திட்டம் அல்லது பயிர் பெயரைத் தேடுக...",
    allCategories: "அனைத்து சேவைகள்",
    categoryAgri: "விவசாயம் & விதைகள்",
    categoryPension: "முதியோர் ஓய்வூதியம்",
    categoryHealth: "மருத்துவ காப்பீடு",
    categoryEducation: "மாணவர் கல்வி உதவி",
    checkEligibility: "எனக்குத் தகுதி உள்ளதா? 30 விநாடிகளில் சரிபார்க்கவும்",
    eligibilityQuestion: "நீங்கள் 2 ஹெக்டேருக்கும் குறைவாக விவசாய நிலம் வைத்துள்ள சிறு விவசாயியா?",
    eligibleResult: "வாழ்த்துகள்! நீங்கள் PM-KISAN திட்டத்திற்குத் தகுதியானவர். விண்ணப்பிக்க கீழே கிளிக் செய்யவும்.",
    notEligibleResult: "உங்கள் நில அளவு தகுதிக்கு உட்பட்டதாக இல்லை, ஆனால் பயிர் காப்பீட்டுத் திட்டங்களுக்குத் தகுதியானவர்.",
    applyNow: "ஒரே கிளிக்கில் விண்ணப்பிக்க (போலி)",

    learnTitle: "நிதி கல்வி அகாடमी",
    learnSubtitle: "வினாடி வினா விளையாடி பாதுகாப்பான வங்கி முறைகளைக் கற்றுக்கொண்டு பரிசுகளை வெல்லுங்கள்.",
    quizSection: "இன்றைய பாதுகாப்பு வினாடி வினா",
    startQuiz: "வினாடி வினாவைத் தொடங்கு",
    scoreText: "உங்களது கல்வி மதிப்பெண்",
    safetyLessonTitle: "பாதுகாப்பான டிஜிட்டல் வங்கி விதிகள்",
    safetyLessonDesc: "இந்த எளிய படங்களின் மூலம் உங்கள் பணத்தைப் பாதுகாப்பாக வைத்திருங்கள்.",
    unlockedBadges: "பெற்ற பேட்ஜ்கள்",

    rewardsTitle: "ஸ்கிராட்ச் செய்து நாணயங்களை வெல்லுங்கள்",
    rewardsSubtitle: "நீங்கள் சேமிக்கும்போதோ அல்லது வினாடி வினாவை முடிக்கும்போதோ தங்க ஸ்கிராட்ச் கார்டுகளைப் பெறுவீர்கள்.",
    scratchCardTitle: "தங்க ஸ்கிராட்ச் கார்டு",
    scratchCardInstructions: "பரிசைக் காண தங்கப் பரப்பில் உங்கள் விரலால் தேய்க்கவும்!",
    cardScratched: "நீங்கள் {amount} வெகுமதி நாணயங்களை வென்றுள்ளீர்கள்!",
    claimReward: "நாணயங்களை பணப்பையில் சேர்க்கவும்",
    myAchievements: "உங்கள் சாதனைகள்",
    
    voiceWelcome: "வணக்கம்! நான் உங்களது குரல் உதவியாளர் 'சேவா'. 'கணக்கு', 'பணம் அனுப்ப' அல்லது 'உதவி' எனப் பேசவும். நான் உங்களுக்கு எவ்வாறு உதவ வேண்டும்?",
    voiceListening: "கேட்டுக்கொண்டிருக்கிறேன்... உங்கள் கட்டளையைக் கூறவும்.",
    voiceError: "மன்னிக்கவும், எனக்குப் புரியவில்லை. தெளிவாகப் பேசவும் அல்லது கீழே உள்ள பட்டனை தட்டவும்.",
    voiceHelpList: "இவற்றைச் சொல்ல முயலவும்: 'இருப்பைச் சரிபார்', 'பணம் அனுப்பு', 'சேமிப்பைத் திற' அல்லது 'தமிழ்/இந்தி/மராத்தி'."
  },
  mr: {
    brandName: "समृद्धी",
    dashboard: "माझे खाते",
    transfer: "पैसे पाठवा",
    savings: "माझी बचत",
    schemes: "सरकारी योजना",
    learn: "शिका आणि जिंका",
    rewards: "बक्षीस",
    settings: "सेटिंग्ज",
    logout: "लॉग आउट",
    back: "मागे",
    loading: "लोड होत आहे...",
    success: "यशस्वी!",
    confirm: "नक्की करा",
    cancel: "रद्द करा",
    retry: "पुन्हा प्रयत्न करा",
    offlineMode: "ऑफलाइन मोड सक्रिय",
    offlineWarning: "इंटरनेट नाही. आपण शिल्लक रक्कम पाहू शकता. इंटरनेट आल्यावर पैसे पाठवले जातील.",
    languageSelect: "भाषा निवडा",
    accessibilityMode: "सुलभता साधने",
    
    heroTitle: "ग्रामीण भारतासाठी सोपे आणि सुरक्षित बँकिंग",
    heroSubtitle: "मराठी, हिंदी आणि तमिळ आवाज मार्गदर्शनासह डिजिटल फायनान्स शिका आणि पैसे वाचवा. पहिल्यांदा वापरणाऱ्यांसाठी खास निर्मित.",
    heroCta: "मोफत खाते उघडा",
    heroCtaAlt: "कसे चालते ते पहा",
    trustedBy: "५०,०००+ ग्रामीण कुटुंबांचा विश्वास",
    heroSupportTag: "विश्वासार्ह मार्गदर्शनासह डिजिटल वित्त शिका",
    benefit1Title: "आवाज मार्गदर्शन",
    benefit1Desc: "स्थानिक भाषेत ऐकण्यासाठी कधीही 'सेवा' सहाय्यकावर टॅप करा.",
    benefit2Title: "ऑफलाइन पेमेंट",
    benefit2Desc: "इंटरनेट नसतानाही पैसे पाठवणे सुरू करा; ते सुरक्षितपणे रांगेत राहते.",
    benefit3Title: "बचतीचे रोपटे",
    benefit3Desc: "आपली बचत शेतातील पिकासारखी वाढताना पहा आणि प्रत्येक बचतीवर अतिरिक्त सोन्याची नाणी मिळवा.",
    benefit4Title: "सोपे पासबुक",
    benefit4Desc: "कोणतेही कठीण बँक स्टेटमेंट नाही. पैशांच्या येण्या-जाण्यासाठी सोपी चित्र चिन्हे.",
    stat1Num: "₹१० कोटी+",
    stat1Label: "ग्रामीण बचतीचे व्यवस्थापन",
    stat2Num: "९९.९%",
    stat2Label: "ऑफलाइन चालण्याचा वेळ",
    stat3Num: "४.८★",
    stat3Label: "सेवा सहाय्यक रेटिंग",
    
    authTitle: "समृद्धीमध्ये आपले स्वागत आहे",
    authSubtitle: "४-अंकी पडताळणी कोड मिळवण्यासाठी आपला फोन नंबर प्रविष्ट करा.",
    phoneLabel: "फोन नंबर",
    phonePlaceholder: "१०-अंकी नंबर टाका",
    sendOtp: "ओटीपी कोड मिळवा",
    otpLabel: "पडताळणी कोड (ओटीपी)",
    otpPlaceholder: "४-अंकी ओटीपी टाका",
    verifyOtp: "साइन इन करा",
    mockSmsAlert: "मॉक एसएमएस: आपला समृद्धी ओटीपी आहे ",
    loginSuccess: "यशस्वीरित्या लॉगिन झाले!",

    welcomeUser: "नमस्ते, रमेश जी",
    totalBalance: "एकूण शिल्लक",
    quickActions: "त्वरित सेवा",
    healthScore: "आर्थिक आरोग्य स्कोर",
    healthScoreDesc: "खूप छान! आपण या महिन्यात ₹८०० वाचवले आहेत.",
    recentTransactions: "नुकतेच झालेले व्यवहार (पासबुक)",
    noTransactions: "अद्याप कोणतेही व्यवहार नाहीत.",
    viewAllPassbook: "डिजिटल पासबुक पहा",
    securityTipTitle: "आजची सुरक्षा टीप",
    securityTips: [
      "आपला ओटीपी किंवा पिन कधीही कोणाशीही शेअर करू नका, बँक अधिकाऱ्यांशीही नाही.",
      "यूपीआय व्यवहार करताना नेहमी हिरवे व्हेरिफाइड चिन्ह तपासा.",
      "पैसे पाठवल्यानंतर शिल्लक रक्कम बरोबर आहे का याची खात्री करा."
    ],
    
    transferTitle: "सुरक्षितपणे पैसे पाठवा",
    sendToPhone: "मोबाईल नंबरवर पाठवा",
    recipientPhone: "मिळवणाऱ्याचा मोबाईल नंबर",
    amountLabel: "पाठवायची रक्कम (₹)",
    amountPlaceholder: "रक्कम टाका, उदा. ५००",
    slideConfirm: "सुरक्षित पेमेंटसाठी उजवीकडे स्लाईड करा",
    qrCodeScan: "क्यूआर कोड स्कॅन करा",
    scanDescription: "बँकेचा क्यूआर कोड हिरव्या स्कॅनर फ्रेमच्या आत आणा.",
    scannerSimulate: "स्कॅनिंगचे अनुकरण करा (मॉक करण्यासाठी दाबा)",
    closeScanner: "कॅमेरा बंद करा",
    recentContacts: "नेहमीचे संपर्क",
    transferSuccess: "₹{amount} चे पेमेंट यशस्वीरित्या {recipient} यांना पाठवले गेले आहे!",
    insufficientFunds: "पैसे पाठवण्यासाठी खात्यात पुरेशी रक्कम नाही.",
    invalidAmount: "कृपया शून्यापेक्षा जास्त वैध रक्कम टाका.",
    invalidPhone: "कृपया वैध १०-अंकी फोन नंबर टाका.",
    miniStatement: "लघु खाते विवरण",

    savingsTitle: "आपले पैसे वाढवा",
    savingsSubtitle: "उद्याच्या चांगल्या भविष्यासाठी पाऊल-दर-पाऊल बचत करा. आपले पैसे सुरक्षितपणे वाढतात.",
    activeGoals: "तुमची बचतीची रोपे",
    createGoal: "नवीन बचतीचे रोपटे लावा",
    goalNamePlaceholder: "ध्येयाचे नाव (उदा. ट्रॅक्टर, मुलांचे शिक्षण)",
    goalTargetPlaceholder: "लक्ष्य रक्कम (₹)",
    addSavings: "रोपटे वाढवण्यासाठी पाणी (पैसे) टाका",
    savingGrowthTip: "बचत करत राहा! दर आठवड्याला बचत केल्यास आपल्याला ५० बोनस सोन्याची नाणी मिळतील.",
    microInvestments: "सूक्ष्म-गुंतवणूक",
    investGold: "डिजिटल सोने (किमान ₹१०)",
    investBonds: "सरकारी पीक बाँड्स (किमान ₹१००)",
    investAction: "आता गुंतवणूक करा",
    investSuccess: "{type} मध्ये ₹{amount} यशस्वीरित्या गुंतवले गेले!",

    schemesTitle: "सरकारी योजना",
    schemesSubtitle: "आपल्या गावातील शेत आणि कुटुंबासाठी योग्य अशी सरकारी आर्थिक मदत शोधा.",
    searchSchemes: "योजनेचे नाव किंवा पिकाचा प्रकार शोधा...",
    allCategories: "सर्व सेवा",
    categoryAgri: "शेती आणि बियाणे",
    categoryPension: "वृद्ध पेन्शन",
    categoryHealth: "वैद्यकीय विमा",
    categoryEducation: "विद्यार्थी शिष्यवृत्ती",
    checkEligibility: "मी पात्र आहे का? ३० सेकंदात तपासा",
    eligibilityQuestion: "आपण २ हेक्टरपेक्षा कमी शेतजमीन असलेले लहान शेतकरी आहात का?",
    eligibleResult: "अभिनंदन! आपण पीएम-किसानसाठी पात्र आहात. अर्ज करण्यासाठी खाली क्लिक करा.",
    notEligibleResult: "आपण जमीन मर्यादा पूर्ण करत नाही, परंतु पीक विमा योजनेसाठी पात्र आहात.",
    applyNow: "एक-क्लिक अर्ज (अनुकरण)",

    learnTitle: "आर्थिक शिक्षण अकादमी",
    learnSubtitle: "क्विझ खेळा, सुरक्षित बँकिंगच्या सवयी शिका, आणि कॅशबॅक जिंका.",
    quizSection: "आज की सुरक्षा प्रश्नमंजुषा",
    startQuiz: "क्विझ सुरू करा",
    scoreText: "आपला शिक्षण स्कोर",
    safetyLessonTitle: "सुरक्षित डिजिटल बँकिंग नियम",
    safetyLessonDesc: "या सोप्या चित्रांद्वारे आपले पैसे सुरक्षित ठेवा.",
    unlockedBadges: "अनलॉक केलेले बॅज",

    rewardsTitle: "स्क्रॅच करा आणि नाणी जिंका",
    rewardsSubtitle: "जेव्हा आपण बचत करता किंवा क्विझ पूर्ण करता, तेव्हा आपण सोन्याचे स्क्रॅच कार्ड जिंकता.",
    scratchCardTitle: "सुवर्ण स्क्रैच कार्ड",
    scratchCardInstructions: "बक्षीस पाहण्यासाठी सोन्याच्या थरावर बोट फिरवा!",
    cardScratched: "आपण {amount} बक्षीस नाणी जिंकली आहेत!",
    claimReward: "नाणी पाकिटात जोडा",
    myAchievements: "तुमच्या यशोगाथा",
    
    voiceWelcome: "नमस्ते! मी तुमची आवाज सहाय्यक 'सेवा' आहे. 'खाते', 'पैसे पाठवा' किंवा 'मदत' बोला. मी आपली काय सेवा करू शकते?",
    voiceListening: "ऐकत आहे... आपला आदेश बोला.",
    voiceError: "क्षमस्व, मला समजले नाही. कृपया स्पष्ट बोला किंवा खालील बटणावर टॅप करा.",
    voiceHelpList: "बोलण्याचा प्रयत्न करा: 'शिल्लक तपासा', 'पैसे पाठवा', 'माझी बचत उघडा' किंवा 'मराठी/हिंदी/तमिळ/इंग्रजी'."
  }
};
