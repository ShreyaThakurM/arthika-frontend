import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Languages } from 'lucide-react';
import { schemes } from '../data/schemes';

type Language = 'en' | 'ta' | 'hi';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'sakhi';
  timestamp: Date;
}

const translations = {
  en: {
    title: 'Sakhi - Your Financial Assistant',
    placeholder: 'Ask me about schemes...',
    send: 'Send',
    greeting: 'Namaste! I am Sakhi, your financial literacy assistant. I can help you find government schemes for education, loans, and healthcare. How can I help you today?',
    examples: [
      'Show me education schemes',
      'What loan schemes are available?',
      'Tell me about healthcare schemes',
      'Show Tamil Nadu schemes',
    ],
  },
  ta: {
    title: 'சகி - உங்கள் நிதி உதவியாளர்',
    placeholder: 'திட்டங்கள் பற்றி கேளுங்கள்...',
    send: 'அனுப்பு',
    greeting: 'வணக்கம்! நான் சகி, உங்கள் நிதி கல்வி உதவியாளர். நான் கல்வி, கடன் மற்றும் சுகாதாரத்திற்கான அரசாங்க திட்டங்களைக் கண்டறிய உதவ முடியும். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?',
    examples: [
      'கல்வி திட்டங்களைக் காட்டு',
      'என்ன கடன் திட்டங்கள் உள்ளன?',
      'சுகாதார திட்டங்களைப் பற்றி சொல்லுங்கள்',
      'தமிழ்நாடு திட்டங்களைக் காட்டு',
    ],
  },
  hi: {
    title: 'सखी - आपकी वित्तीय सहायक',
    placeholder: 'योजनाओं के बारे में पूछें...',
    send: 'भेजें',
    greeting: 'नमस्ते! मैं सखी हूं, आपकी वित्तीय साक्षरता सहायक। मैं शिक्षा, ऋण और स्वास्थ्य सेवा के लिए सरकारी योजनाओं को खोजने में मदद कर सकती हूं। आज मैं आपकी कैसे मदद कर सकती हूं?',
    examples: [
      'शिक्षा योजनाएं दिखाएं',
      'कौन सी ऋण योजनाएं उपलब्ध हैं?',
      'स्वास्थ्य योजनाओं के बारे में बताएं',
      'तमिलनाडु योजनाएं दिखाएं',
    ],
  },
};

export function SakhiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [language, setLanguage] = useState<Language>('en');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const t = translations[language];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addSakhiMessage(t.greeting);
    }
  }, [isOpen, language]);

  const addSakhiMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'sakhi',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const addUserMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const processQuery = (query: string): string => {
    const lowerQuery = query.toLowerCase();

    // Check for combined Tamil Nadu + Category queries first (most specific)
    const isTNQuery = lowerQuery.includes('tamil nadu') || lowerQuery.includes('தமிழ்நாடு') || lowerQuery.includes('तमिलनाडु') || lowerQuery.includes('tn') || lowerQuery.includes('state') || lowerQuery.includes('amma');
    const isCentralQuery = lowerQuery.includes('central') || lowerQuery.includes('government') || lowerQuery.includes('केंद्र') || lowerQuery.includes('india') || lowerQuery.includes('pradhan mantri');
    const isEducationQuery = lowerQuery.includes('education') || lowerQuery.includes('கல்வி') || lowerQuery.includes('शिक्षा') || lowerQuery.includes('scholarship') || lowerQuery.includes('study');
    const isLoanQuery = lowerQuery.includes('loan') || lowerQuery.includes('கடன்') || lowerQuery.includes('ऋण') || lowerQuery.includes('business') || lowerQuery.includes('mudra') || lowerQuery.includes('entrepreneur') || lowerQuery.includes('svanidhi') || lowerQuery.includes('vendor') || lowerQuery.includes('housing') || lowerQuery.includes('two wheeler') || lowerQuery.includes('mobility');
    const isHealthQuery = lowerQuery.includes('health') || lowerQuery.includes('சுகாதார') || lowerQuery.includes('स्वास्थ्य') || lowerQuery.includes('medical') || lowerQuery.includes('hospital') || lowerQuery.includes('sanitation') || lowerQuery.includes('toilet');

    // Tamil Nadu + Category combination
    if (isTNQuery && isEducationQuery) {
      const tnEducationSchemes = schemes.filter((s) => s.type === 'tamilnadu' && s.category === 'education');
      if (language === 'en') {
        return `I found ${tnEducationSchemes.length} Tamil Nadu education schemes for you:\n\n${tnEducationSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   Apply: ${s.link}`)
          .join('\n\n')}`;
      } else if (language === 'ta') {
        return `உங்களுக்காக ${tnEducationSchemes.length} தமிழ்நாடு கல்வி திட்டங்களைக் கண்டேன்:\n\n${tnEducationSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   விண்ணப்பிக்க: ${s.link}`)
          .join('\n\n')}`;
      } else {
        return `मैंने आपके लिए ${tnEducationSchemes.length} तमिलनाडु शिक्षा योजनाएं पाईं:\n\n${tnEducationSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   आवेदन करें: ${s.link}`)
          .join('\n\n')}`;
      }
    }

    if (isTNQuery && isLoanQuery) {
      const tnLoanSchemes = schemes.filter((s) => s.type === 'tamilnadu' && s.category === 'loans');
      if (language === 'en') {
        return `I found ${tnLoanSchemes.length} Tamil Nadu loan schemes for you:\n\n${tnLoanSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   Apply: ${s.link}`)
          .join('\n\n')}`;
      } else if (language === 'ta') {
        return `உங்களுக்காக ${tnLoanSchemes.length} தமிழ்நாடு கடன் திட்டங்களைக் கண்டேன்:\n\n${tnLoanSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   விண்ணப்பிக்க: ${s.link}`)
          .join('\n\n')}`;
      } else {
        return `मैंने आपके लिए ${tnLoanSchemes.length} तमिलनाडु ऋण योजनाएं पाईं:\n\n${tnLoanSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   आवेदन करें: ${s.link}`)
          .join('\n\n')}`;
      }
    }

    if (isTNQuery && isHealthQuery) {
      const tnHealthSchemes = schemes.filter((s) => s.type === 'tamilnadu' && s.category === 'healthcare');
      if (language === 'en') {
        return `I found ${tnHealthSchemes.length} Tamil Nadu healthcare schemes for you:\n\n${tnHealthSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   Apply: ${s.link}`)
          .join('\n\n')}`;
      } else if (language === 'ta') {
        return `உங்களுக்காக ${tnHealthSchemes.length} தமிழ்நாடு சுகாதார திட்டங்களைக் கண்டேன்:\n\n${tnHealthSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   விண்ணப்பிக்க: ${s.link}`)
          .join('\n\n')}`;
      } else {
        return `मैंने आपके लिए ${tnHealthSchemes.length} तमिलनाडु स्वास्थ्य योजनाएं पाईं:\n\n${tnHealthSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   आवेदन करें: ${s.link}`)
          .join('\n\n')}`;
      }
    }

    // Central Government + Category combination
    if (isCentralQuery && isEducationQuery) {
      const centralEducationSchemes = schemes.filter((s) => s.type === 'government' && s.category === 'education');
      if (language === 'en') {
        return `I found ${centralEducationSchemes.length} Central Government education schemes for you:\n\n${centralEducationSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   Apply: ${s.link}`)
          .join('\n\n')}`;
      } else if (language === 'ta') {
        return `உங்களுக்காக ${centralEducationSchemes.length} மத்திய அரசு கல்வி திட்டங்களைக் கண்டேன்:\n\n${centralEducationSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   விண்ணப்பிக்க: ${s.link}`)
          .join('\n\n')}`;
      } else {
        return `मैंने आपके लिए ${centralEducationSchemes.length} केंद्र सरकार शिक्षा योजनाएं पाईं:\n\n${centralEducationSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   आवेदन करें: ${s.link}`)
          .join('\n\n')}`;
      }
    }

    if (isCentralQuery && isLoanQuery) {
      const centralLoanSchemes = schemes.filter((s) => s.type === 'government' && s.category === 'loans');
      if (language === 'en') {
        return `I found ${centralLoanSchemes.length} Central Government loan schemes for you:\n\n${centralLoanSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   Apply: ${s.link}`)
          .join('\n\n')}`;
      } else if (language === 'ta') {
        return `உங்களுக்காக ${centralLoanSchemes.length} மத்திய அரசு கடன் திட்டங்களைக் கண்டேன்:\n\n${centralLoanSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   விண்ணப்பிக்க: ${s.link}`)
          .join('\n\n')}`;
      } else {
        return `मैंने आपके लिए ${centralLoanSchemes.length} केंद्र सरकार ऋण योजनाएं पाईं:\n\n${centralLoanSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   आवेदन करें: ${s.link}`)
          .join('\n\n')}`;
      }
    }

    if (isCentralQuery && isHealthQuery) {
      const centralHealthSchemes = schemes.filter((s) => s.type === 'government' && s.category === 'healthcare');
      if (language === 'en') {
        return `I found ${centralHealthSchemes.length} Central Government healthcare schemes for you:\n\n${centralHealthSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   Apply: ${s.link}`)
          .join('\n\n')}`;
      } else if (language === 'ta') {
        return `உங்களுக்காக ${centralHealthSchemes.length} மத்திய அரசு சுகாதார திட்டங்களைக் கண்டேன்:\n\n${centralHealthSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   விண்ணப்பிக்க: ${s.link}`)
          .join('\n\n')}`;
      } else {
        return `मैंने आपके लिए ${centralHealthSchemes.length} केंद्र सरकार स्वास्थ्य योजनाएं पाईं:\n\n${centralHealthSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   आवेदन करें: ${s.link}`)
          .join('\n\n')}`;
      }
    }

    // General Education queries (no specific government type)
    if (isEducationQuery && !isTNQuery && !isCentralQuery) {
      const educationSchemes = schemes.filter((s) => s.category === 'education');
      if (language === 'en') {
        return `I found ${educationSchemes.length} education schemes for you:\n\n${educationSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   Apply: ${s.link}`)
          .join('\n\n')}`;
      } else if (language === 'ta') {
        return `உங்களுக்காக ${educationSchemes.length} கல்வி திட்டங்களைக் கண்டேன்:\n\n${educationSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   விண்ணப்பிக்க: ${s.link}`)
          .join('\n\n')}`;
      } else {
        return `मैंने आपके लिए ${educationSchemes.length} शिक्षा योजनाएं पाईं:\n\n${educationSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   आवेदन करें: ${s.link}`)
          .join('\n\n')}`;
      }
    }

    // General Loan queries (no specific government type)
    if (isLoanQuery && !isTNQuery && !isCentralQuery) {
      const loanSchemes = schemes.filter((s) => s.category === 'loans');
      if (language === 'en') {
        return `I found ${loanSchemes.length} loan schemes for you:\n\n${loanSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   Apply: ${s.link}`)
          .join('\n\n')}`;
      } else if (language === 'ta') {
        return `உங்களுக்காக ${loanSchemes.length} கடன் திட்டங்களைக் கண்டேன்:\n\n${loanSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   விண்ணப்பிக்க: ${s.link}`)
          .join('\n\n')}`;
      } else {
        return `मैंने आपके लिए ${loanSchemes.length} ऋण योजनाएं पाईं:\n\n${loanSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   आवेदन करें: ${s.link}`)
          .join('\n\n')}`;
      }
    }

    // General Healthcare queries (no specific government type)
    if (isHealthQuery && !isTNQuery && !isCentralQuery) {
      const healthSchemes = schemes.filter((s) => s.category === 'healthcare');
      if (language === 'en') {
        return `I found ${healthSchemes.length} healthcare schemes for you:\n\n${healthSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   Apply: ${s.link}`)
          .join('\n\n')}`;
      } else if (language === 'ta') {
        return `உங்களுக்காக ${healthSchemes.length} சுகாதார திட்டங்களைக் கண்டேன்:\n\n${healthSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   விண்ணப்பிக்க: ${s.link}`)
          .join('\n\n')}`;
      } else {
        return `मैंने आपके लिए ${healthSchemes.length} स्वास्थ्य योजनाएं पाईं:\n\n${healthSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   आवेदन करें: ${s.link}`)
          .join('\n\n')}`;
      }
    }

    // Tamil Nadu queries (all categories)
    if (isTNQuery && !isEducationQuery && !isLoanQuery && !isHealthQuery) {
      const tnSchemes = schemes.filter((s) => s.type === 'tamilnadu');
      if (language === 'en') {
        return `I found ${tnSchemes.length} Tamil Nadu schemes for you:\n\n${tnSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   Apply: ${s.link}`)
          .join('\n\n')}`;
      } else if (language === 'ta') {
        return `உங்களுக்காக ${tnSchemes.length} தமிழ்நாடு திட்டங்களைக் கண்டேன்:\n\n${tnSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   விண்ணப்பிக்க: ${s.link}`)
          .join('\n\n')}`;
      } else {
        return `मैंने आपके लिए ${tnSchemes.length} तमिलनाडु योजनाएं पाईं:\n\n${tnSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   आवेदन करें: ${s.link}`)
          .join('\n\n')}`;
      }
    }

    // Central Government queries (all categories)
    if (isCentralQuery && !isEducationQuery && !isLoanQuery && !isHealthQuery) {
      const govSchemes = schemes.filter((s) => s.type === 'government');
      if (language === 'en') {
        return `I found ${govSchemes.length} Central Government schemes for you:\n\n${govSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   Apply: ${s.link}`)
          .join('\n\n')}`;
      } else if (language === 'ta') {
        return `உங்களுக்காக ${govSchemes.length} மத்திய அரசுத் திட்டங்களைக் கண்டேன்:\n\n${govSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   விண்ணப்பிக்க: ${s.link}`)
          .join('\n\n')}`;
      } else {
        return `मैंने आपके लिए ${govSchemes.length} केंद्र सरकार की योजनाएं पाईं:\n\n${govSchemes
          .map((s, i) => `${i + 1}. ${s.name}\n   ${s.shortDescription}\n   आवेदन करें: ${s.link}`)
          .join('\n\n')}`;
      }
    }

    // Specific scheme searches
    const matchedScheme = schemes.find((s) =>
      s.name.toLowerCase().includes(lowerQuery) || lowerQuery.includes(s.name.toLowerCase().split(' ')[0])
    );
    if (matchedScheme) {
      if (language === 'en') {
        return `${matchedScheme.name}\n\n${matchedScheme.description}\n\nEligibility:\n${matchedScheme.eligibility
          .map((e) => `• ${e}`)
          .join('\n')}\n\nHow to Apply:\n${matchedScheme.howToApply}\n\nApply here: ${matchedScheme.link}`;
      } else if (language === 'ta') {
        return `${matchedScheme.name}\n\n${matchedScheme.description}\n\nதகுதி:\n${matchedScheme.eligibility
          .map((e) => `• ${e}`)
          .join('\n')}\n\nவிண்ணப்பிக்கும் முறை:\n${matchedScheme.howToApply}\n\nஇங்கே விண்ணப்பிக்கவும்: ${matchedScheme.link}`;
      } else {
        return `${matchedScheme.name}\n\n${matchedScheme.description}\n\nपात्रता:\n${matchedScheme.eligibility
          .map((e) => `• ${e}`)
          .join('\n')}\n\nआवेदन कैसे करें:\n${matchedScheme.howToApply}\n\nयहां आवेदन करें: ${matchedScheme.link}`;
      }
    }

    // Default response
    if (language === 'en') {
      return `I can help you find information about:\n• Education schemes\n• Loan schemes\n• Healthcare schemes\n• Tamil Nadu specific schemes\n• Central Government schemes\n\nPlease ask me about any of these categories!`;
    } else if (language === 'ta') {
      return `நான் உங்களுக்கு தகவல் கண்டறிய உதவ முடியும்:\n• கல்வி திட்டங்கள்\n• கடன் திட்டங்கள்\n• சுகாதார திட்டங்கள்\n• தமிழ்நாடு குறிப்பிட்ட திட்டங்கள்\n• மத்திய அரசு திட்டங்கள்\n\nதயவுசெய்து இந்த வகைகளில் ஏதேனும் ஒன்றைப் பற்றி என்னிடம் கேளுங்கள்!`;
    } else {
      return `मैं आपको निम्नलिखित जानकारी खोजने में मदद कर सकती हूं:\n• शिक्षा योजनाएं\n• ऋण योजनाएं\n• स्वास्थ्य योजनाएं\n• तमिलनाडु विशिष्ट योजनाएं\n• केंद्र सरकार की योजनाएं\n\nकृपया मुझसे इन श्रेणियों में से किसी एक के बारे में पूछें!`;
    }
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    addUserMessage(inputText);
    const response = processQuery(inputText);
    setTimeout(() => {
      addSakhiMessage(response);
    }, 500);

    setInputText('');
  };

  const handleExampleClick = (example: string) => {
    setInputText(example);
  };

  const cycleLanguage = () => {
    const languages: Language[] = ['en', 'ta', 'hi'];
    const currentIndex = languages.indexOf(language);
    const nextIndex = (currentIndex + 1) % languages.length;
    setLanguage(languages[nextIndex]);
    setMessages([]);
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center z-50"
          aria-label="Open Sakhi Chatbot"
        >
          <MessageCircle className="h-8 w-8" />
        </button>
      )}

      {/* Backdrop - Click to close */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40"
          onClick={() => setIsOpen(false)}
          aria-label="Close chatbot backdrop"
        />
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden border border-purple-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg">{t.title}</h3>
              <p className="text-xs text-purple-100">
                {language === 'en' && 'Online'}
                {language === 'ta' && 'இணையத்தில்'}
                {language === 'hi' && 'ऑनलाइन'}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={cycleLanguage}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                title="Change Language"
              >
                <Languages className="h-5 w-5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-purple-50/30">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`mb-4 flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl whitespace-pre-wrap ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-br-none'
                      : 'bg-white text-gray-800 rounded-bl-none shadow-md'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Example Questions */}
          {messages.length <= 1 && (
            <div className="p-3 bg-white border-t border-purple-100">
              <p className="text-xs text-gray-600 mb-2 font-semibold">
                {language === 'en' && 'Try asking:'}
                {language === 'ta' && 'முயற்சி செய்யுங்கள்:'}
                {language === 'hi' && 'पूछने का प्रयास करें:'}
              </p>
              <div className="flex flex-wrap gap-2">
                {t.examples.slice(0, 2).map((example, index) => (
                  <button
                    key={index}
                    onClick={() => handleExampleClick(example)}
                    className="text-xs bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full hover:bg-purple-200 transition-colors"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 bg-white border-t border-purple-100">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t.placeholder}
                className="flex-1 px-4 py-2 border border-purple-200 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
              />
              <button
                onClick={handleSend}
                className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:from-purple-700 hover:to-pink-700 transition-all"
                aria-label={t.send}
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}