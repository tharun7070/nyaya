export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English', flag: '🇮🇳' },
  { code: 'hi', label: 'Hindi', native: 'हिंदी', flag: '🇮🇳' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்', flag: '🇮🇳' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা', flag: '🇮🇳' },
  { code: 'mr', label: 'Marathi', native: 'मराठी', flag: '🇮🇳' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ', flag: '🇮🇳' },
];

export const UI_TEXT = {
  en: {
    placeholder: 'Ask any legal question... e.g. "What is IPC 420?" or "How to file RTI?"',
    thinking: 'NyayaAI is thinking...',
    noResult: 'I could not find specific laws for your query. Please consult a qualified lawyer.',
    generateFIR: 'Generate FIR',
    generateRTI: 'Generate RTI',
    generateConsumer: 'Consumer Complaint',
    legalDocs: 'Legal Documents',
    lawSearch: 'Search Laws',
    authority: 'Where to Go',
    freeLegal: '🏛️ Free Legal Aid: Contact your District Legal Services Authority (DLSA)',
    quickQuestions: 'Quick Questions',
    copy: 'Copy',
    copied: 'Copied!',
    download: 'Download',
    micStart: 'Click to speak',
    micStop: 'Listening...',
  },
  hi: {
    placeholder: 'कोई भी कानूनी सवाल पूछें... जैसे "IPC 420 क्या है?" या "RTI कैसे दाखिल करें?"',
    thinking: 'NyayaAI सोच रही है...',
    noResult: 'आपके प्रश्न के लिए कोई विशिष्ट कानून नहीं मिला। कृपया किसी वकील से सलाह लें।',
    generateFIR: 'FIR बनाएं',
    generateRTI: 'RTI बनाएं',
    generateConsumer: 'उपभोक्ता शिकायत',
    legalDocs: 'कानूनी दस्तावेज़',
    lawSearch: 'कानून खोजें',
    authority: 'कहाँ जाएं',
    freeLegal: '🏛️ मुफ्त कानूनी सहायता: जिला विधिक सेवा प्राधिकरण (DLSA) से संपर्क करें',
    quickQuestions: 'त्वरित प्रश्न',
    copy: 'कॉपी करें',
    copied: 'कॉपी हुआ!',
    download: 'डाउनलोड',
    micStart: 'बोलने के लिए क्लिक करें',
    micStop: 'सुन रहा है...',
  },
};

export function getUIText(lang) {
  return UI_TEXT[lang] || UI_TEXT.en;
}

export const QUICK_QUESTIONS = [
  { en: 'What is IPC 420?', hi: 'IPC 420 क्या है?' },
  { en: 'How to file an FIR?', hi: 'FIR कैसे दर्ज करें?' },
  { en: 'What are my fundamental rights?', hi: 'मेरे मौलिक अधिकार क्या हैं?' },
  { en: 'How to file an RTI?', hi: 'RTI कैसे दाखिल करें?' },
  { en: 'Consumer complaint against online fraud', hi: 'ऑनलाइन धोखाधड़ी के खिलाफ उपभोक्ता शिकायत' },
  { en: 'Domestic violence rights', hi: 'घरेलू हिंसा के खिलाफ अधिकार' },
];
