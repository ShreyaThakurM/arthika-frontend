import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Send, User, RefreshCw, Volume2, ChevronRight } from 'lucide-react';
import { useSakhi } from '../hooks/useSakhi';

const LANGUAGES = [
  { code: 'english', name: 'English', nativeName: 'English', langCode: 'en-IN', greeting: 'Hello! I am Sakhi, your personal welfare guide. Please fill in your details so I can find the best government schemes just for you!' },
  { code: 'hindi', name: 'Hindi', nativeName: 'हिंदी', langCode: 'hi-IN', greeting: 'नमस्ते! मैं सखी हूं, आपकी व्यक्तिगत कल्याण मार्गदर्शक। कृपया अपना विवरण भरें ताकि मैं आपके लिए सबसे अच्छी सरकारी योजनाएं खोज सकूं!' },
  { code: 'tamil', name: 'Tamil', nativeName: 'தமிழ்', langCode: 'ta-IN', greeting: 'வணக்கம்! நான் சகி, உங்கள் தனிப்பட்ட நல வழிகாட்டி. உங்களுக்கான சிறந்த அரசு திட்டங்களை கண்டறிய உங்கள் விவரங்களை பூர்த்தி செய்யுங்கள்!' },
  { code: 'telugu', name: 'Telugu', nativeName: 'తెలుగు', langCode: 'te-IN', greeting: 'నమస్కారం! నేను సఖి, మీ వ్యక్తిగత సంక్షేమ మార్గదర్శి. మీకు అత్యుత్తమ ప్రభుత్వ పథకాలు కనుగొనడానికి మీ వివరాలు నింపండి!' },
  { code: 'kannada', name: 'Kannada', nativeName: 'ಕನ್ನಡ', langCode: 'kn-IN', greeting: 'ನಮಸ್ಕಾರ! ನಾನು ಸಖಿ, ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಕಲ್ಯಾಣ ಮಾರ್ಗದರ್ಶಿ. ನಿಮಗೆ ಅತ್ಯುತ್ತಮ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ತುಂಬಿರಿ!' },
  { code: 'malayalam', name: 'Malayalam', nativeName: 'മലയാളം', langCode: 'ml-IN', greeting: 'നമസ്കാരം! ഞാൻ സഖി, നിങ്ങളുടെ വ്യക്തിഗത ക്ഷേമ വഴികാട്ടി. നിങ്ങൾക്ക് മികച്ച സർക്കാർ പദ്ധതികൾ കണ്ടെത്താൻ നിങ്ങളുടെ വിവരങ്ങൾ പൂരിപ്പിക്കൂ!' },
  { code: 'bengali', name: 'Bengali', nativeName: 'বাংলা', langCode: 'bn-IN', greeting: 'নমস্কার! আমি সখি, আপনার ব্যক্তিগত কল্যাণ পথপ্রদর্শক। আপনার জন্য সেরা সরকারি প্রকল্প খুঁজে পেতে আপনার বিবরণ পূরণ করুন!' },
  { code: 'marathi', name: 'Marathi', nativeName: 'मराठी', langCode: 'mr-IN', greeting: 'नमस्कार! मी सखी, तुमची वैयक्तिक कल्याण मार्गदर्शक. तुमच्यासाठी सर्वोत्तम सरकारी योजना शोधण्यासाठी तुमचा तपशील भरा!' },
  { code: 'gujarati', name: 'Gujarati', nativeName: 'ગુજરાતી', langCode: 'gu-IN', greeting: 'નમસ્તે! હું સખી છું, તમારી વ્યક્તિગત કલ્યાણ માર્ગદર્શક. તમારા માટે શ્રેષ્ઠ સરકારી યોજનાઓ શોધવા માટે તમારી વિગતો ભરો!' },
  { code: 'punjabi', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', langCode: 'pa-IN', greeting: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਸਖੀ ਹਾਂ, ਤੁਹਾਡੀ ਨਿੱਜੀ ਭਲਾਈ ਮਾਰਗਦਰਸ਼ਕ। ਤੁਹਾਡੇ ਲਈ ਸਭ ਤੋਂ ਵਧੀਆ ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਲੱਭਣ ਲਈ ਆਪਣਾ ਵੇਰਵਾ ਭਰੋ!' },
  { code: 'odia', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', langCode: 'or-IN', greeting: 'ନମସ୍କାର! ମୁଁ ସଖୀ, ଆପଣଙ୍କ ବ୍ୟକ୍ତିଗତ କଲ୍ୟାଣ ମାର୍ଗଦର୍ଶିକା। ଆପଣଙ୍କ ପାଇଁ ସର୍ବୋତ୍ତମ ସରକାରୀ ଯୋଜନା ଖୋଜିବାକୁ ଆପଣଙ୍କ ବିବରଣୀ ପୂରଣ କରନ୍ତୁ!' },
  { code: 'assamese', name: 'Assamese', nativeName: 'অসমীয়া', langCode: 'as-IN', greeting: 'নমস্কাৰ! মই সখী, আপোনাৰ ব্যক্তিগত কল্যাণ পথপ্ৰদৰ্শক। আপোনাৰ বাবে সৰ্বোত্তম চৰকাৰী আঁচনি বিচাৰিবলৈ আপোনাৰ বিৱৰণ পূৰণ কৰক!' },
  { code: 'urdu', name: 'Urdu', nativeName: 'اردو', langCode: 'ur-PK', greeting: 'السلام علیکم! میں سکھی ہوں، آپ کی ذاتی فلاح و بہبود کی رہنما۔ آپ کے لیے بہترین سرکاری اسکیمیں تلاش کرنے کے لیے اپنی تفصیلات بھریں!' },
];

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh',
];

const CATEGORIES = [
  { value: 'education', label: '📚 Education' },
  { value: 'loans', label: '💰 Loans' },
  { value: 'healthcare', label: '🏥 Healthcare' },
  { value: 'housing', label: '🏠 Housing' },
  { value: 'jobs', label: '💼 Jobs & Skills' },
  { value: 'rural', label: '🌾 Rural & Farming' },
  { value: 'savings', label: '🏦 Savings' },
  { value: 'social', label: '🤝 Social Welfare' },
];

type Step = 'language' | 'greeting' | 'profile' | 'chat';

const SakhiAvatar = ({ size = 'md', speaking = false }: { size?: 'sm' | 'md' | 'lg', speaking?: boolean }) => {
  const sizes = { sm: 'w-9 h-9', md: 'w-16 h-16', lg: 'w-32 h-32' };
  const innerSizes = { sm: 'w-8 h-8', md: 'w-14 h-14', lg: 'w-28 h-28' };
  return (
    <div className={`${sizes[size]} rounded-full bg-primary flex items-center justify-center flex-shrink-0 overflow-hidden border-2 border-white shadow-lg ${speaking ? 'ring-4 ring-primary/40 animate-pulse' : ''}`}>
      <svg viewBox="0 0 100 100" className={innerSizes[size]} xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="100" r="40" fill="#8B4513"/>
        <circle cx="50" cy="38" r="24" fill="#FDDBB4"/>
        <path d="M26 36 Q28 8 50 10 Q72 8 74 36" fill="#3d1f0a"/>
        <path d="M26 36 Q18 32 20 42" fill="#3d1f0a"/>
        <path d="M74 36 Q82 32 80 42" fill="#3d1f0a"/>
        <circle cx="41" cy="39" r="3.5" fill="#2d1505"/>
        <circle cx="59" cy="39" r="3.5" fill="#2d1505"/>
        <circle cx="42" cy="38" r="1" fill="white"/>
        <circle cx="60" cy="38" r="1" fill="white"/>
        <ellipse cx="36" cy="47" rx="5" ry="2.5" fill="#f0a090" opacity="0.6"/>
        <ellipse cx="64" cy="47" rx="5" ry="2.5" fill="#f0a090" opacity="0.6"/>
        <path d={speaking ? "M43 49 Q50 55 57 49" : "M43 49 Q50 54 57 49"} stroke="#d07060" strokeWidth="1.8" fill={speaking ? "#f0a090" : "none"} strokeLinecap="round"/>
        <circle cx="74" cy="28" r="6" fill="#B22222" opacity="0.9"/>
        <path d="M74 22 Q80 18 76 14 Q72 18 74 22" fill="#B22222" opacity="0.9"/>
        <path d="M68 25 Q64 18 60 20 Q62 26 68 25" fill="#B22222" opacity="0.8"/>
        <path d="M33 22 Q50 4 67 22" stroke="#3d1f0a" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
        <rect x="44" y="62" width="12" height="10" fill="#E8734A" rx="2"/>
        <path d="M50 72 L50 80" stroke="#E8734A" strokeWidth="2"/>
      </svg>
    </div>
  );
};

export default function Sakhi() {
  const { messages, loading, userProfile, sendMessage, sendAudio, updateProfile, clearChat } = useSakhi();
  const [step, setStep] = useState<Step>('language');
  const [selectedLang, setSelectedLang] = useState<typeof LANGUAGES[0] | null>(null);
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [greetingText, setGreetingText] = useState('');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const playGreeting = (lang: typeof LANGUAGES[0]) => {
    window.speechSynthesis.cancel();
    setGreetingText(lang.greeting);

    const speak = () => {
      const utterance = new SpeechSynthesisUtterance(lang.greeting);
      utterance.rate = 0.85;
      utterance.pitch = 1.3;
      utterance.volume = 1.0;
      utterance.lang = lang.langCode;

      const voices = window.speechSynthesis.getVoices();

      const femaleVoice =
        voices.find(v => v.name.includes('Heera')) ||
        voices.find(v => v.name.includes('Zira')) ||
        voices.find(v => v.name.includes('Aria')) ||
        voices.find(v => v.name.includes('Jenny')) ||
        voices.find(v => v.name.includes('Natasha')) ||
        voices.find(v => v.name.includes('Samantha')) ||
        voices.find(v => v.name.includes('Victoria')) ||
        voices.find(v => v.name.includes('female') || v.name.includes('Female')) ||
        voices.find(v => v.lang === lang.langCode) ||
        voices.find(v => v.lang.startsWith('en-IN')) ||
        voices.find(v => v.lang.startsWith('en'));

      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }

      utterance.onstart = () => setIsSpeaking(true);

      utterance.onend = () => {
        setIsSpeaking(false);
        setTimeout(() => setStep('profile'), 1000);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        setTimeout(() => setStep('profile'), 1000);
      };

      window.speechSynthesis.speak(utterance);
    };

    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.onvoiceschanged = null;
        setTimeout(speak, 500);
      };
    } else {
      setTimeout(speak, 500);
    }
  };

  const handleLanguageSelect = (lang: typeof LANGUAGES[0]) => {
    setSelectedLang(lang);
    updateProfile({ language_preference: lang.code });
    setStep('greeting');
    playGreeting(lang);
  };

  const skipGreeting = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setStep('profile');
  };

  const handleProfileSubmit = () => {
    setStep('chat');
    sendMessage(
      `Hello Sakhi! I am ${userProfile.age || 'not specified'} years old, ${userProfile.employment_status || 'not specified'}, ${userProfile.marital_status || 'not specified'}, from ${userProfile.state || 'not specified'}. I need help with ${userProfile.query_category || 'general'} schemes. Please guide me.`
    );
  };

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];
      mediaRecorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        stream.getTracks().forEach(t => t.stop());
        await sendAudio(audioBlob);
      };
      mediaRecorder.start();
      setIsRecording(true);
    } catch {
      alert('Microphone access denied. Please allow microphone access and try again.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleReset = () => {
    window.speechSynthesis.cancel();
    clearChat();
    setStep('language');
    setSelectedLang(null);
    setInput('');
    setIsSpeaking(false);
  };

  // ─── STEP 1: LANGUAGE SELECTION ───
  if (step === 'language') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#fdf0eb] to-[#f0e8f5] flex items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-10">
            <div className="relative inline-block">
              <SakhiAvatar size="lg" />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"/>
              </div>
            </div>
            <h1 className="font-headline text-4xl font-bold text-primary mt-6 mb-1">Sakhi</h1>
            <p className="text-on-surface-variant">Your Personal Welfare Guide</p>
            <p className="text-on-surface-variant text-sm mt-3 bg-white/60 rounded-full px-4 py-1.5 inline-block">
              अपनी भाषा चुनें • Choose your language
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageSelect(lang)}
                className="bg-white rounded-2xl p-4 border-2 border-transparent hover:border-primary hover:bg-primary-container/10 transition-all text-left group shadow-sm hover:shadow-md"
              >
                <div className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors">
                  {lang.nativeName}
                </div>
                <div className="text-xs text-on-surface-variant mt-0.5">{lang.name}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ─── STEP 2: GREETING ───
  if (step === 'greeting') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#fdf0eb] to-[#f0e8f5] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">

          <div className="relative inline-block mb-8">
            <div className={`w-44 h-44 rounded-full bg-primary flex items-center justify-center mx-auto shadow-2xl border-4 border-white ${isSpeaking ? 'ring-8 ring-primary/20' : ''}`}>
              <svg viewBox="0 0 100 100" className="w-36 h-36" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="100" r="40" fill="#8B4513"/>
                <circle cx="50" cy="38" r="24" fill="#FDDBB4"/>
                <path d="M26 36 Q28 8 50 10 Q72 8 74 36" fill="#3d1f0a"/>
                <path d="M26 36 Q18 32 20 42" fill="#3d1f0a"/>
                <path d="M74 36 Q82 32 80 42" fill="#3d1f0a"/>
                <circle cx="41" cy="39" r="3.5" fill="#2d1505"/>
                <circle cx="59" cy="39" r="3.5" fill="#2d1505"/>
                <circle cx="42" cy="38" r="1" fill="white"/>
                <circle cx="60" cy="38" r="1" fill="white"/>
                <ellipse cx="36" cy="47" rx="5" ry="2.5" fill="#f0a090" opacity="0.6"/>
                <ellipse cx="64" cy="47" rx="5" ry="2.5" fill="#f0a090" opacity="0.6"/>
                <path d={isSpeaking ? "M43 49 Q50 56 57 49" : "M43 49 Q50 54 57 49"} stroke="#d07060" strokeWidth="1.8" fill={isSpeaking ? "#f09080" : "none"} strokeLinecap="round"/>
                <circle cx="74" cy="28" r="6" fill="#B22222" opacity="0.9"/>
                <path d="M74 22 Q80 18 76 14 Q72 18 74 22" fill="#B22222" opacity="0.9"/>
                <path d="M33 22 Q50 4 67 22" stroke="#3d1f0a" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
                <rect x="44" y="62" width="12" height="10" fill="#E8734A" rx="2"/>
              </svg>
            </div>

            {isSpeaking && (
              <>
                <div className="absolute top-1/2 -left-10 transform -translate-y-1/2 flex items-center gap-0.5">
                  {[1,2,3,2,1].map((h, i) => (
                    <div key={i} className="w-1.5 bg-primary rounded-full animate-bounce"
                      style={{ height: `${h * 10}px`, animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
                <div className="absolute top-1/2 -right-10 transform -translate-y-1/2 flex items-center gap-0.5">
                  {[1,2,3,2,1].map((h, i) => (
                    <div key={i} className="w-1.5 bg-primary rounded-full animate-bounce"
                      style={{ height: `${h * 10}px`, animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="mb-2">
            <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium ${isSpeaking ? 'bg-primary text-on-primary' : 'bg-surface text-on-surface-variant'}`}>
              <Volume2 className={`h-4 w-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
              {isSpeaking ? 'Sakhi is speaking...' : 'Preparing greeting...'}
            </span>
          </div>

          <h2 className="font-headline text-2xl font-bold text-primary mb-6">
            {selectedLang?.nativeName}
          </h2>

          <div className="bg-white rounded-3xl p-6 border border-outline-variant/20 shadow-md mb-6 text-left">
            <p className="text-on-surface text-sm leading-relaxed">{greetingText}</p>
          </div>

          <button
            onClick={skipGreeting}
            className="bg-surface-container border border-outline-variant text-on-surface px-8 py-3 rounded-xl text-sm font-medium hover:border-primary hover:text-primary transition shadow-sm"
          >
            Skip and continue →
          </button>
        </div>
      </div>
    );
  }

  // ─── STEP 3: PROFILE FORM ───
  if (step === 'profile') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#fdf0eb] to-[#f0e8f5] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full">

          <div className="flex items-center gap-4 mb-8">
            <SakhiAvatar size="md" />
            <div>
              <h2 className="font-headline text-2xl font-bold text-primary leading-tight">Tell me about yourself</h2>
              <p className="text-on-surface-variant text-sm">I will find the best schemes for you</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-md border border-outline-variant/20 space-y-5">

            <div>
              <label className="text-sm font-medium text-on-surface mb-1.5 block">Your Age *</label>
              <input
                type="number"
                placeholder="e.g. 28"
                value={userProfile.age || ''}
                onChange={(e) => updateProfile({ age: parseInt(e.target.value) || undefined })}
                className="w-full border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary bg-surface-container-low"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-on-surface mb-1.5 block">Employment Status</label>
              <select
                value={userProfile.employment_status || ''}
                onChange={(e) => updateProfile({ employment_status: e.target.value })}
                className="w-full border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary bg-surface-container-low"
              >
                <option value="">Select status</option>
                <option value="homemaker">Homemaker</option>
                <option value="employed">Employed</option>
                <option value="self-employed">Self Employed</option>
                <option value="unemployed">Unemployed</option>
                <option value="student">Student</option>
                <option value="farmer">Farmer</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-on-surface mb-1.5 block">Marital Status</label>
              <select
                value={userProfile.marital_status || ''}
                onChange={(e) => updateProfile({ marital_status: e.target.value })}
                className="w-full border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary bg-surface-container-low"
              >
                <option value="">Select status</option>
                <option value="single">Single</option>
                <option value="married">Married</option>
                <option value="widowed">Widowed</option>
                <option value="divorced">Divorced</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-on-surface mb-1.5 block">Your State *</label>
              <select
                value={userProfile.state || ''}
                onChange={(e) => updateProfile({ state: e.target.value })}
                className="w-full border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary bg-surface-container-low"
              >
                <option value="">Select state</option>
                {STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-on-surface mb-2 block">What do you need help with?</label>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.value}
                    onClick={() => updateProfile({ query_category: cat.value })}
                    className={`px-3 py-2.5 rounded-xl text-sm font-medium transition border text-left ${
                      userProfile.query_category === cat.value
                        ? 'bg-primary text-on-primary border-primary'
                        : 'border-outline-variant text-on-surface-variant hover:border-primary hover:bg-primary-container/20'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleProfileSubmit}
              disabled={!userProfile.age || !userProfile.state}
              className="w-full bg-primary text-on-primary py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
              Chat with Sakhi
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── STEP 4: CHAT ───
  return (
    <div className="min-h-screen bg-background flex flex-col">

      <div className="bg-primary text-on-primary px-6 py-3 flex items-center justify-between sticky top-16 z-40 shadow-md">
        <div className="flex items-center gap-3">
          <SakhiAvatar size="sm" />
          <div>
            <h1 className="font-headline font-bold text-lg leading-none">Sakhi</h1>
            <p className="text-xs opacity-80">{selectedLang?.nativeName} • {userProfile.state}</p>
          </div>
        </div>
        <button onClick={handleReset} className="p-2 rounded-lg hover:bg-white/10 transition" title="Start over">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 max-w-3xl mx-auto w-full">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 mb-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'assistant' && <SakhiAvatar size="sm" />}
            <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user'
                ? 'bg-primary text-on-primary rounded-tr-sm'
                : 'bg-surface-container-low text-on-surface rounded-tl-sm border border-outline-variant/30'
            }`}>
              <p className="whitespace-pre-wrap">{msg.content}</p>
              {msg.schemes_referenced && msg.schemes_referenced.length > 0 && (
                <div className="mt-2 pt-2 border-t border-outline-variant/30">
                  <p className="text-xs opacity-70 mb-1">Schemes referenced:</p>
                  {msg.schemes_referenced.map((s, j) => (
                    <span key={j} className="inline-block text-xs bg-primary-container/30 text-primary px-2 py-0.5 rounded-full mr-1 mt-0.5">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
            {msg.role === 'user' && (
              <div className="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0 mt-1">
                <User className="h-4 w-4 text-on-secondary-container" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 mb-4">
            <SakhiAvatar size="sm" />
            <div className="bg-surface-container-low px-5 py-4 rounded-2xl rounded-tl-sm border border-outline-variant/30">
              <div className="flex gap-1.5 items-center">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="sticky bottom-0 bg-surface border-t border-outline-variant/30 px-4 py-4 shadow-lg">
        <div className="max-w-3xl mx-auto flex items-end gap-2">
          <div className="flex-1 bg-surface-container-low border border-outline-variant rounded-2xl px-4 py-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Sakhi anything..."
              rows={1}
              className="w-full bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant resize-none focus:outline-none max-h-32"
            />
          </div>
          <button
            onMouseDown={startRecording}
            onMouseUp={stopRecording}
            onTouchStart={startRecording}
            onTouchEnd={stopRecording}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition flex-shrink-0 ${
              isRecording ? 'bg-error text-on-error animate-pulse' : 'bg-surface-container-low border border-outline-variant text-on-surface-variant hover:border-primary'
            }`}
            title="Hold to record"
          >
            {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="w-12 h-12 rounded-2xl bg-primary text-on-primary flex items-center justify-center hover:opacity-90 transition disabled:opacity-50 flex-shrink-0"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
        <p className="text-center text-xs text-on-surface-variant mt-2">
          Hold mic to record • Press Enter to send
        </p>
      </div>
    </div>
  );
}