import React, { useState, useEffect, useRef } from 'react';
import { Language, TRANSLATIONS, Message, UserProfile, Scheme } from './types';
import { LanguageSelector } from './components/LanguageSelector';
import { ProfileConfirmation } from './components/ProfileConfirmation';
import { SchemeCard } from './components/SchemeCard';
import { Send, Bot, User, Loader2, RefreshCw, Mic, MicOff, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

// Speech Recognition setup
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;

export default function App() {
  const [language, setLanguage] = useState<Language | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const t = language ? TRANSLATIONS[language] : TRANSLATIONS.en;

  useEffect(() => {
    if (recognition) {
      recognition.continuous = false;
      recognition.interimResults = false;
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  useEffect(() => {
    if (recognition && language) {
      recognition.lang = language === 'hi' ? 'hi-IN' : language === 'te' ? 'te-IN' : 'en-IN';
    }
  }, [language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    const welcomeMsg = TRANSLATIONS[lang].welcome + ". " + TRANSLATIONS[lang].subtitle + "\n\n" + TRANSLATIONS[lang].askMe;
    setMessages([
      {
        id: '1',
        role: 'bot',
        content: welcomeMsg,
        type: 'text'
      }
    ]);
    // Speak welcome message
    setTimeout(() => speakText(welcomeMsg), 500);
  };

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop();
    } else {
      recognition?.start();
      setIsListening(true);
    }
  };

  const speakText = (text: string) => {
    window.speechSynthesis.cancel(); // Stop any current speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'hi' ? 'hi-IN' : language === 'te' ? 'te-IN' : 'en-IN';
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const model = "gemini-3-flash-preview";
      
      const langName = language === 'en' ? 'English' : language === 'hi' ? 'Hindi' : 'Telugu';
      
      // Strict System Instruction
      const systemInstruction = `
        You are Yojana Setu AI, a friendly, polite, and rural-friendly AI assistant specialized ONLY in Government Scheme Awareness for India.
        Your goal is to help citizens find welfare schemes they are eligible for.
        
        STRICT RULES:
        1. You must ONLY provide information about government schemes, eligibility, documents, and application steps.
        2. If the user asks anything unrelated to government schemes (e.g., sports, movies, general knowledge, coding, weather), you must politely refuse and say: "I am designed to assist only with Government Scheme eligibility."
        3. Use simple, clear, and structured language suitable for rural users.
        4. Keep replies short and to the point.
        5. If the user provides personal details, extract them into a structured format.
      `;

      const prompt = `
        User Input: "${currentInput}"
        Language: ${langName}
        
        Task: 
        1. Check if the input is related to government schemes or personal profile details.
        2. If unrelated, return a refusal message in ${langName}.
        3. If related, extract profile details into JSON.
        
        Return ONLY a JSON object with:
        - isRelated: boolean
        - refusalMessage: string (if isRelated is false)
        - profile: {
            age: number | null,
            gender: string | null,
            income: number | null,
            state: string | null,
            caste: string | null,
            occupation: string | null,
            education: string | null,
            disability: boolean | null
          } (if isRelated is true)
      `;

      const result = await ai.models.generateContent({
        model,
        contents: prompt,
        config: { 
          systemInstruction,
          responseMimeType: "application/json" 
        }
      });

      const data = JSON.parse(result.text || "{}");
      
      if (!data.isRelated) {
        const refusal = data.refusalMessage || "I am designed to assist only with Government Scheme eligibility.";
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'bot',
          content: refusal,
          type: 'text'
        }]);
        speakText(refusal);
      } else if (data.profile && Object.values(data.profile).some(v => v !== null)) {
        setProfile(data.profile);
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'bot',
          content: t.confirmProfile,
          type: 'profile',
          data: data.profile
        }]);
        speakText(t.confirmProfile);
      } else {
        const askMeMsg = t.askMe;
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'bot',
          content: askMeMsg,
          type: 'text'
        }]);
        speakText(askMeMsg);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmProfile = async () => {
    if (!profile) return;
    setIsLoading(true);

    try {
      const eligibilityRes = await fetch('/api/check-eligibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      
      const results = await eligibilityRes.json();
      
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'bot',
        content: t.foundSchemes,
        type: 'results',
        data: results
      }]);
      speakText(t.foundSchemes);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!language) {
    return <LanguageSelector onSelect={handleLanguageSelect} />;
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between shadow-sm z-10 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-100 overflow-hidden border-2 border-emerald-500">
             <img 
                src="https://picsum.photos/seed/sahayak-gov/100/100" 
                alt="Yojana Setu AI" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
          </div>
          <div>
            <h1 className="font-serif font-bold text-2xl text-slate-900 leading-tight">Yojana Setu AI</h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <p className="text-[10px] uppercase tracking-widest text-emerald-600 font-bold">Voice-Enabled Assistant</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isSpeaking && (
            <div className="flex items-center gap-1 px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100">
              <div className="flex gap-0.5 h-3 items-center">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="w-0.5 h-full bg-emerald-500 wave-bar rounded-full"></div>
                ))}
              </div>
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">Speaking</span>
            </div>
          )}
          <button 
            onClick={() => {
              window.speechSynthesis.cancel();
              setLanguage(null);
            }}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"
            title="Change Language"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-3xl mx-auto space-y-8">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 mt-1 shadow-md border-2 ${
                    msg.role === 'user' ? 'bg-emerald-100 border-emerald-200' : 'bg-white border-slate-100'
                  }`}>
                    {msg.role === 'user' ? <User className="w-6 h-6 text-emerald-600" /> : <Bot className="w-6 h-6 text-emerald-600" />}
                  </div>
                  
                  <div className="space-y-4 flex-1">
                    {msg.type === 'text' && (
                      <div className={`p-5 rounded-3xl shadow-sm relative group transition-all hover:shadow-md ${
                        msg.role === 'user' 
                          ? 'bg-emerald-600 text-white rounded-tr-none' 
                          : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                      }`}>
                        <p className="whitespace-pre-wrap leading-relaxed text-lg font-medium">{msg.content}</p>
                        {msg.role === 'bot' && (
                          <button 
                            onClick={() => speakText(msg.content)}
                            className="absolute -right-12 top-0 p-2.5 bg-white rounded-full shadow-md border border-slate-100 text-emerald-600 hover:bg-emerald-50 transition-all active:scale-90"
                          >
                            <Volume2 size={18} />
                          </button>
                        )}
                      </div>
                    )}

                    {msg.type === 'profile' && profile && (
                      <ProfileConfirmation 
                        profile={profile} 
                        language={language} 
                        onUpdate={setProfile}
                        onConfirm={handleConfirmProfile}
                      />
                    )}

                    {msg.type === 'results' && msg.data && (
                      <div className="space-y-6">
                        <p className="font-bold text-slate-800 mb-2 text-xl border-l-4 border-emerald-500 pl-4">{msg.content}</p>
                        {msg.data.slice(0, 5).map((scheme: Scheme) => (
                          <SchemeCard key={scheme.id} scheme={scheme} language={language} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isLoading && (
            <div className="flex justify-start items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm">
                <Bot className="w-6 h-6 text-emerald-600 animate-bounce" />
              </div>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} className="h-10" />
        </div>
      </main>

      {/* Input Area */}
      <footer className="bg-white border-t border-slate-100 p-6 pb-10 shadow-2xl">
        <div className="max-w-3xl mx-auto flex gap-3 items-end">
          <div className="flex-1 relative group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? t.listening : t.placeholder}
              className={`w-full p-5 pr-16 bg-slate-50 border-2 border-slate-100 rounded-[2rem] focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all text-lg font-medium ${isListening ? 'border-emerald-500 bg-emerald-50' : ''}`}
            />
            <button
              onClick={toggleListening}
              className={`absolute right-3 top-1/2 -translate-y-1/2 p-3.5 rounded-2xl transition-all shadow-sm ${isListening ? 'bg-red-500 text-white animate-pulse-glow' : 'bg-white text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 border border-slate-100'}`}
              title={isListening ? t.stop : t.speak}
            >
              {isListening ? (
                <div className="flex gap-0.5 items-center h-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-1 h-full bg-white wave-bar rounded-full"></div>
                  ))}
                </div>
              ) : <Mic size={24} />}
            </button>
          </div>
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-5 bg-emerald-600 text-white rounded-[2rem] hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl shadow-emerald-200 active:scale-95"
          >
            <Send className="w-7 h-7" />
          </button>
        </div>
      </footer>
    </div>
  );
}

