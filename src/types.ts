export type Language = 'en' | 'hi' | 'te';

export interface UserProfile {
  age: number | null;
  gender: string | null;
  income: number | null;
  state: string | null;
  caste: string | null;
  occupation: string | null;
  education: string | null;
  disability: boolean | null;
}

export interface Scheme {
  id: number;
  name: string;
  description: string;
  min_age: number;
  max_age: number;
  max_income: number;
  gender: string;
  state: string;
  caste: string;
  occupation: string;
  documents: string;
  link: string;
  score?: number;
  status?: string;
  reasons?: string[];
  missing?: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'bot';
  content: string;
  type: 'text' | 'profile' | 'results';
  data?: any;
}

export const TRANSLATIONS = {
  en: {
    welcome: "Welcome to Yojana Setu AI",
    subtitle: "Your guide to government welfare schemes.",
    selectLanguage: "Select your language",
    startChat: "Start Chatting",
    askMe: "Ask me anything about schemes or tell me about yourself...",
    extracting: "Extracting your profile details...",
    checking: "Checking eligibility for all schemes...",
    foundSchemes: "Based on your profile, here are the best schemes for you:",
    eligible: "Fully Eligible",
    likelyEligible: "Likely Eligible",
    notEligible: "Not Eligible",
    documents: "Required Documents",
    applyNow: "Apply Now",
    whyEligible: "Why you are eligible:",
    missingCriteria: "Missing criteria:",
    updateProfile: "Update Profile",
    confirmProfile: "Confirm Profile Details",
    age: "Age",
    gender: "Gender",
    income: "Annual Income",
    state: "State",
    caste: "Caste",
    occupation: "Occupation",
    disability: "Disability Status",
    yes: "Yes",
    no: "No",
    submit: "Check Eligibility",
    placeholder: "Type your message or use the microphone...",
    listening: "Listening...",
    speak: "Speak",
    stop: "Stop",
    listen: "Listen",
  },
  hi: {
    welcome: "योजना सेतु AI में आपका स्वागत है",
    subtitle: "सरकारी कल्याणकारी योजनाओं के लिए आपका मार्गदर्शक।",
    selectLanguage: "अपनी भाषा चुनें",
    startChat: "चैट शुरू करें",
    askMe: "योजनाओं के बारे में कुछ भी पूछें या मुझे अपने बारे में बताएं...",
    extracting: "आपकी प्रोफ़ाइल विवरण निकाल रहा है...",
    checking: "सभी योजनाओं के लिए पात्रता की जाँच कर रहा है...",
    foundSchemes: "आपकी प्रोफ़ाइल के आधार पर, यहाँ आपके लिए सबसे अच्छी योजनाएँ हैं:",
    eligible: "पूरी तरह से पात्र",
    likelyEligible: "संभावित पात्र",
    notEligible: "पात्र नहीं",
    documents: "आवश्यक दस्तावेज़",
    applyNow: "अभी आवेदन करें",
    whyEligible: "आप पात्र क्यों हैं:",
    missingCriteria: "लापता मानदंड:",
    updateProfile: "प्रोफ़ाइल अपडेट करें",
    confirmProfile: "प्रोफ़ाइल विवरण की पुष्टि करें",
    age: "आयु",
    gender: "लिंग",
    income: "वार्षिक आय",
    state: "राज्य",
    caste: "जाति",
    occupation: "व्यवसाय",
    disability: "विकलांगता स्थिति",
    yes: "हाँ",
    no: "नहीं",
    submit: "पात्रता जाँचें",
    placeholder: "अपना संदेश टाइप करें या माइक्रोफ़ोन का उपयोग करें...",
    listening: "सुन रहा हूँ...",
    speak: "बोलें",
    stop: "रुकें",
    listen: "सुनें",
  },
  te: {
    welcome: "యోజన సేతు AI కి స్వాగతు",
    subtitle: "ప్రభుత్వ సంక్షేమ పథకాలకు మీ మార్గదర్శి.",
    selectLanguage: "మీ భాషను ఎంచుకోండి",
    startChat: "చాటింగ్ ప్రారంభించండి",
    askMe: "పథకాల గురించి ఏదైనా అడగండి లేదా మీ గురించి నాకు చెప్పండి...",
    extracting: "మీ ప్రొఫైల్ వివరాలను సేకరిస్తున్నాను...",
    checking: "అన్ని పథకాలకు అర్హతను తనిఖీ చేస్తున్నాను...",
    foundSchemes: "మీ ప్రొఫైల్ ఆధారంగా, మీ కోసం ఉత్తమ పథకాలు ఇక్కడ ఉన్నాయి:",
    eligible: "పూర్తిగా అర్హులు",
    likelyEligible: "అర్హత పొందే అవకాశం ఉంది",
    notEligible: "అర్హులు కారు",
    documents: "అవసరమైన పత్రాలు",
    applyNow: "ఇప్పుడే దరఖాస్తు చేసుకోండి",
    whyEligible: "మీరు ఎందుకు అర్హులంటే:",
    missingCriteria: "తక్కువైన ప్రమాణాలు:",
    updateProfile: "ప్రొఫైల్ అప్‌డేట్ చేయండి",
    confirmProfile: "ప్రొఫైల్ వివరాలను ధృవీకరించండి",
    age: "వయస్సు",
    gender: "లింగం",
    income: "వార్షిక ఆదాయం",
    state: "రాష్ట్రం",
    caste: "కులం",
    occupation: "వృత్తి",
    disability: "వైకల్యం స్థితి",
    yes: "అవును",
    no: "కాదు",
    submit: "అర్హతను తనిఖీ చేయండి",
    placeholder: "మీ సందేశాన్ని టైప్ చేయండి లేదా మైక్రోఫోన్ ఉపయోగించండి...",
    listening: "వింటున్నాను...",
    speak: "మాట్లాడండి",
    stop: "ఆపండి",
    listen: "వినండి",
  }
};
