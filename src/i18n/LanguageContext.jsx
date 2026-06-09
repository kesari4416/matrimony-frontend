import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

const STORAGE_KEY = "sakhya_lang";

const dictionary = {
  en: {
    // Header
    nav_home: "Home",
    nav_browse: "Browse Profiles",
    nav_dashboard: "My Dashboard",
    nav_my_profile: "My Bio",
    nav_admin: "Admin",
    sign_in: "Sign In",
    register_99: "Register · ₹99",
    logout: "Logout",
    matrimony: "Matrimony",

    // Landing
    trusted_local: "Trusted Local Matrimony",
    hero_title_1: "Sacred bonds,",
    hero_title_2: "handpicked with care.",
    hero_subtitle:
      "Sakhya is a personally-run matrimony brokerage. Every profile is verified, every introduction guided. View bio details for just ₹99 — contact details remain protected, shared only after we connect with both families.",
    join_99: "Join for ₹99",
    already_member: "Already a member",
    verified_profiles: "Verified profiles",
    personal_broker: "Personal broker",
    family_first: "Family-first",
    why_sakhya: "Why Sakhya",
    broker_knows: "A broker who knows the families.",
    broker_desc:
      "Unlike algorithmic apps, Sakhya is run by a real local broker. We meet families, verify backgrounds, and only share contact information once both sides agree.",
    privacy_first: "Privacy first",
    privacy_desc: "Photos blurred, contacts hidden — until we facilitate a proper introduction.",
    categorised_search: "Categorised search",
    categorised_desc: "Browse by religion, caste, community, and sub-community with hierarchical filters.",
    personal_touch: "Personal touch",
    personal_touch_desc: "Direct WhatsApp/call with the broker. No bots, no spam, only intent-driven matches.",
    featured_matches: "Featured Matches",
    glimpse: "A glimpse into our circle.",
    glimpse_desc: "Photos and full identities are revealed only to paid members through us. Join for ₹99 to view detailed bios.",
    unlock_profiles: "Unlock profiles",
    no_profiles_yet: "No profiles listed yet. Check back soon.",
    ready_partner: "Ready to find your partner?",
    pay_one_time:
      "Pay a one-time ₹99 access fee. View detailed bios. Express interest. We do the rest — personally.",
    register_for_99: "Register for ₹99",

    // Login
    sign_in_label: "Sign in",
    welcome_back: "Welcome back",
    welcome_home: "Welcome home.",
    welcome_home_desc: "Continue where you left off and discover thoughtful matches curated for you.",
    email: "Email",
    password: "Password",
    signing_in: "Signing in…",
    no_account: "Don't have an account?",

    // Register
    create_account: "Create account",
    join_sakhya: "Join Sakhya",
    new_chapter: "Begin a new chapter.",
    new_chapter_desc: "Join Sakhya for just ₹99 — a one-time access fee for verified, broker-assisted matchmaking.",
    full_name: "Full name",
    phone: "Phone",
    password_hint: "Password (min 6 chars)",
    creating: "Creating…",
    create_pay: "Create account · proceed to ₹99 payment",
    already_member_q: "Already a member?",

    // Payment
    one_time_access: "One-time access fee",
    unlock_for_99: "Unlock Sakhya for ₹99",
    one_time_desc: "A one-time payment that grants you lifetime access to view verified profile bios.",
    secure_razorpay: "Secure payment by Razorpay",
    mock_mode: "Mock mode · no real charge",
    pay_razorpay_title: "Pay securely with Razorpay",
    pay_razorpay_desc: "UPI, cards, netbanking, wallets — all supported. ₹99 one-time.",
    opening_checkout: "Opening checkout…",
    pay_99_razorpay: "Pay ₹99 with Razorpay",
    mock_payment_note: "Mock payment — no real card will be charged. Add Razorpay keys to enable live payments.",
    card_number: "Card number",
    card_holder: "Card holder",
    expiry: "Expiry",
    cvv: "CVV",
    processing: "Processing…",
    pay_99_mock: "Pay ₹99 (mock)",
    order_summary: "Order summary",
    lifetime_access_fee: "Lifetime access fee",
    taxes: "Taxes",
    total: "Total",
    one_time_lifetime: "One-time payment, lifetime access.",
    photos_protected: "Photos & contact remain protected always.",
    broker_consent: "Broker shares contact only after mutual consent.",
    all_set: "You're all set.",
    account_active: "Your account is active. Browse profiles to begin.",
    browse_profiles_btn: "Browse profiles",

    // Browse
    browse_label: "Browse",
    find_match: "Find your match",
    loading: "Loading…",
    verified_profile_count: "verified profile",
    verified_profile_count_p: "verified profiles",
    filters: "Filters",
    search_ph: "Name, occupation…",
    looking_for: "Looking for",
    any: "Any",
    bride: "Bride (Female)",
    groom: "Groom (Male)",
    religion: "Religion",
    caste: "Caste",
    community: "Community",
    sub_community: "Sub-community",
    location: "Location",
    city: "City",
    min_age: "Min age",
    max_age: "Max age",
    apply: "Apply",
    reset: "Reset",
    no_match_filter: "No profiles match your filters.",
    search: "Search",

    // Footer
    footer_tagline: "A trusted local marriage brokerage built on relationships, values and care. Every introduction handled personally.",
    direct_broker_contact: "Direct Broker Contact",
    how_it_works: "How it works",
    step_1: "Register and pay ₹99 sign-in fee.",
    step_2: "Browse verified profiles by religion, caste, community.",
    step_3: "Express interest — we share contact details privately.",
    all_matches: "All matches made with care.",

    // Language
    language: "Language",
  },

  ta: {
    // Header
    nav_home: "முகப்பு",
    nav_browse: "சுயவிவரங்களைப் பார்",
    nav_dashboard: "எனது டாஷ்போர்டு",
    nav_my_profile: "எனது சுயவிவரம்",
    nav_admin: "நிர்வாகி",
    sign_in: "உள்நுழைய",
    register_99: "பதிவு · ₹99",
    logout: "வெளியேறு",
    matrimony: "திருமணம்",

    // Landing
    trusted_local: "நம்பகமான உள்ளூர் திருமண சேவை",
    hero_title_1: "புனிதமான பிணைப்புகள்,",
    hero_title_2: "அன்போடு தேர்ந்தெடுக்கப்பட்டவை.",
    hero_subtitle:
      "ஸாக்யா ஒரு தனிநபர் நடத்தும் திருமண சேவையாகும். ஒவ்வொரு சுயவிவரமும் சரிபார்க்கப்படுகிறது, ஒவ்வொரு அறிமுகமும் வழிநடத்தப்படுகிறது. வெறும் ₹99-க்கு சுயவிவர விவரங்களைப் பாருங்கள் — தொடர்பு விவரங்கள் பாதுகாக்கப்பட்டு, இரு குடும்பங்களையும் இணைத்த பிறகே பகிரப்படும்.",
    join_99: "₹99-க்கு சேருங்கள்",
    already_member: "ஏற்கனவே உறுப்பினரா",
    verified_profiles: "சரிபார்க்கப்பட்ட சுயவிவரங்கள்",
    personal_broker: "தனிப்பட்ட திருமண தரகர்",
    family_first: "குடும்பம் முதல்",
    why_sakhya: "ஏன் ஸாக்யா",
    broker_knows: "குடும்பங்களை அறிந்த ஒரு தரகர்.",
    broker_desc:
      "வழக்கமான ஆப்களைப் போல் இல்லாமல், ஸாக்யா ஒரு உண்மையான உள்ளூர் தரகரால் நடத்தப்படுகிறது. குடும்பங்களை சந்தித்து, பின்னணியை சரிபார்த்து, இரு தரப்பும் ஒப்புக்கொண்ட பிறகே தொடர்பு தகவல்களைப் பகிர்கிறோம்.",
    privacy_first: "தனியுரிமை முதலில்",
    privacy_desc: "முறையான அறிமுகம் நடக்கும்வரை புகைப்படங்கள் மறைக்கப்படும், தொடர்புகள் ரகசியமாக இருக்கும்.",
    categorised_search: "வகைப்படுத்தப்பட்ட தேடல்",
    categorised_desc: "மதம், சாதி, சமூகம் மற்றும் உட்பிரிவு என கட்டமைப்பான வடிகட்டிகள் மூலம் தேடுங்கள்.",
    personal_touch: "தனிப்பட்ட அணுகுமுறை",
    personal_touch_desc: "தரகருடன் நேரடி வாட்ஸ்அப்/அழைப்பு. போட்கள் இல்லை, ஸ்பேம் இல்லை, நோக்கம் கொண்ட பொருத்தங்கள் மட்டுமே.",
    featured_matches: "சிறப்புப் பொருத்தங்கள்",
    glimpse: "எங்கள் வட்டத்தின் ஒரு பார்வை.",
    glimpse_desc: "புகைப்படங்களும் முழு அடையாளங்களும் எங்கள் மூலம் கட்டணம் செலுத்திய உறுப்பினர்களுக்கு மட்டுமே வெளிப்படுத்தப்படும். விரிவான சுயவிவரங்களைப் பார்க்க ₹99-க்கு சேருங்கள்.",
    unlock_profiles: "சுயவிவரங்களைத் திற",
    no_profiles_yet: "இன்னும் சுயவிவரங்கள் இல்லை. விரைவில் மீண்டும் பாருங்கள்.",
    ready_partner: "உங்கள் ஜோடியைக் கண்டுபிடிக்க தயாரா?",
    pay_one_time:
      "ஒரு முறை ₹99 அணுகல் கட்டணம் செலுத்துங்கள். விரிவான சுயவிவரங்களைப் பாருங்கள். ஆர்வத்தை வெளிப்படுத்துங்கள். மீதியை நாங்கள் தனிப்பட்ட முறையில் செய்கிறோம்.",
    register_for_99: "₹99-க்கு பதிவு செய்க",

    // Login
    sign_in_label: "உள்நுழைய",
    welcome_back: "மீண்டும் வருக",
    welcome_home: "வீட்டிற்கு வரவேற்கிறோம்.",
    welcome_home_desc: "நீங்கள் நிறுத்திய இடத்திலிருந்து தொடருங்கள், உங்களுக்காக தேர்ந்தெடுக்கப்பட்ட பொருத்தங்களைக் கண்டறியுங்கள்.",
    email: "மின்னஞ்சல்",
    password: "கடவுச்சொல்",
    signing_in: "உள்நுழைகிறது…",
    no_account: "கணக்கு இல்லையா?",

    // Register
    create_account: "கணக்கை உருவாக்கு",
    join_sakhya: "ஸாக்யாவில் சேருங்கள்",
    new_chapter: "புதிய அத்தியாயத்தைத் தொடங்குங்கள்.",
    new_chapter_desc: "சரிபார்க்கப்பட்ட, தரகர்-உதவியுடன் கூடிய திருமணப் பொருத்தத்திற்கு வெறும் ₹99-க்கு ஸாக்யாவில் சேருங்கள்.",
    full_name: "முழுப் பெயர்",
    phone: "தொலைபேசி",
    password_hint: "கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)",
    creating: "உருவாக்கப்படுகிறது…",
    create_pay: "கணக்கை உருவாக்கி · ₹99 கட்டணத்திற்கு செல்லுங்கள்",
    already_member_q: "ஏற்கனவே உறுப்பினரா?",

    // Payment
    one_time_access: "ஒரு முறை அணுகல் கட்டணம்",
    unlock_for_99: "₹99-க்கு ஸாக்யாவைத் திறக்கவும்",
    one_time_desc: "சரிபார்க்கப்பட்ட சுயவிவரங்களைப் பார்க்க வாழ்நாள் அணுகலை வழங்கும் ஒரு முறை கட்டணம்.",
    secure_razorpay: "Razorpay மூலம் பாதுகாப்பான கட்டணம்",
    mock_mode: "சோதனை முறை · உண்மையான கட்டணம் இல்லை",
    pay_razorpay_title: "Razorpay மூலம் பாதுகாப்பாக செலுத்துங்கள்",
    pay_razorpay_desc: "UPI, கார்டுகள், நெட் பேங்கிங், வாலெட் — அனைத்தும் ஆதரிக்கப்படுகின்றன. ₹99 ஒரு முறை.",
    opening_checkout: "செக்அவுட் திறக்கப்படுகிறது…",
    pay_99_razorpay: "Razorpay மூலம் ₹99 செலுத்து",
    mock_payment_note: "சோதனை கட்டணம் — உண்மையான கார்டு கட்டணம் செலுத்தப்படாது. நேரடி கட்டணங்களுக்கு Razorpay விசைகளைச் சேர்க்கவும்.",
    card_number: "கார்டு எண்",
    card_holder: "கார்டு வைத்திருப்பவர்",
    expiry: "காலாவதி",
    cvv: "CVV",
    processing: "செயல்படுத்தப்படுகிறது…",
    pay_99_mock: "₹99 செலுத்து (சோதனை)",
    order_summary: "ஆர்டர் சுருக்கம்",
    lifetime_access_fee: "வாழ்நாள் அணுகல் கட்டணம்",
    taxes: "வரிகள்",
    total: "மொத்தம்",
    one_time_lifetime: "ஒரு முறை கட்டணம், வாழ்நாள் அணுகல்.",
    photos_protected: "புகைப்படங்களும் தொடர்புகளும் எப்போதும் பாதுகாக்கப்படும்.",
    broker_consent: "இருதரப்பு சம்மதத்துக்குப் பிறகே தரகர் தொடர்பை பகிர்வார்.",
    all_set: "நீங்கள் தயாராக உள்ளீர்கள்.",
    account_active: "உங்கள் கணக்கு செயலில் உள்ளது. சுயவிவரங்களை உலாவத் தொடங்குங்கள்.",
    browse_profiles_btn: "சுயவிவரங்களைப் பார்",

    // Browse
    browse_label: "உலாவு",
    find_match: "உங்கள் ஜோடியைக் கண்டறியுங்கள்",
    loading: "ஏற்றுகிறது…",
    verified_profile_count: "சரிபார்க்கப்பட்ட சுயவிவரம்",
    verified_profile_count_p: "சரிபார்க்கப்பட்ட சுயவிவரங்கள்",
    filters: "வடிகட்டிகள்",
    search_ph: "பெயர், தொழில்…",
    looking_for: "தேடுவது",
    any: "ஏதேனும்",
    bride: "மணமகள் (பெண்)",
    groom: "மணமகன் (ஆண்)",
    religion: "மதம்",
    caste: "சாதி",
    community: "சமூகம்",
    sub_community: "உட்பிரிவு",
    location: "இடம்",
    city: "நகரம்",
    min_age: "குறைந்தபட்ச வயது",
    max_age: "அதிகபட்ச வயது",
    apply: "பயன்படுத்து",
    reset: "மீட்டமை",
    no_match_filter: "உங்கள் வடிகட்டிகளுக்கு பொருந்தும் சுயவிவரம் இல்லை.",
    search: "தேடல்",

    // Footer
    footer_tagline: "உறவுகள், மதிப்புகள் மற்றும் அக்கறை அடிப்படையில் கட்டமைக்கப்பட்ட நம்பகமான உள்ளூர் திருமண சேவை. ஒவ்வொரு அறிமுகமும் தனிப்பட்ட முறையில் கையாளப்படுகிறது.",
    direct_broker_contact: "நேரடி தரகர் தொடர்பு",
    how_it_works: "எப்படி வேலை செய்கிறது",
    step_1: "பதிவு செய்து ₹99 உள்நுழைவு கட்டணம் செலுத்துங்கள்.",
    step_2: "மதம், சாதி, சமூகத்தின் அடிப்படையில் சரிபார்க்கப்பட்ட சுயவிவரங்களை உலாவுங்கள்.",
    step_3: "ஆர்வத்தை வெளிப்படுத்துங்கள் — தொடர்பு விவரங்களை தனிப்பட்ட முறையில் பகிர்வோம்.",
    all_matches: "அனைத்து பொருத்தங்களும் அக்கறையுடன் செய்யப்படுகின்றன.",

    // Language
    language: "மொழி",
  },
};

const LanguageContext = createContext({ lang: "en", t: (k) => k, toggleLang: () => {}, setLang: () => {} });

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === "undefined") return "en";
    return localStorage.getItem(STORAGE_KEY) || "en";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l) => setLangState(l === "ta" ? "ta" : "en"), []);
  const toggleLang = useCallback(() => setLangState((prev) => (prev === "en" ? "ta" : "en")), []);

  const t = useCallback(
    (key) => {
      const dict = dictionary[lang] || dictionary.en;
      return dict[key] ?? dictionary.en[key] ?? key;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang, setLang }}>{children}</LanguageContext.Provider>
  );
}

export const useT = () => useContext(LanguageContext);
