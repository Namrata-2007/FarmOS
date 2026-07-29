import React, { useState, useRef } from 'react';
import {
  Bot,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  Sparkles,
  RefreshCw,
  Globe,
  User,
} from 'lucide-react';
import { ChatMessage } from '../types';

interface VoiceAssistantProps {
  selectedLanguage: string;
  onLanguageChange: (lang: string) => void;
}

const SAMPLE_QUESTIONS = [
  'Why are my tomato leaves turning yellow with dark spots?',
  'What is the current tomato mandi price forecast in Nagpur?',
  'How do I apply for the PM-KUSUM 90% solar pump subsidy?',
  'How much water is needed per acre for Bt Cotton during flowering?',
  'What is the organic treatment for fall armyworm in maize?',
];

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({
  selectedLanguage,
  onLanguageChange,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-0',
      sender: 'assistant',
      text: `Hello! I am your FarmOS AI Agriculture Assistant. How can I assist you with your crops, weather actions, or government schemes today? (Ask me in ${selectedLanguage})`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: selectedLanguage,
    },
  ]);
  const [inputText, setInputText] = useState<string>('');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isThinking, setIsThinking] = useState<boolean>(false);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Web Speech API Voice Recognition
  const toggleVoiceRecognition = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser. You can type your question.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;

      // Set recognition language
      if (selectedLanguage.includes('Hindi')) recognition.lang = 'hi-IN';
      else if (selectedLanguage.includes('Marathi')) recognition.lang = 'mr-IN';
      else if (selectedLanguage.includes('Telugu')) recognition.lang = 'te-IN';
      else if (selectedLanguage.includes('Tamil')) recognition.lang = 'ta-IN';
      else if (selectedLanguage.includes('Punjabi')) recognition.lang = 'pa-IN';
      else recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch (err) {
      console.error('Speech recognition error:', err);
      setIsListening(false);
    }
  };

  // Send question to AI backend & generate audio TTS
  const handleSend = async (textToSend: string = inputText) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: selectedLanguage,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsThinking(true);

    try {
      // 1. Get Text Answer from Gemini Assistant
      const response = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: textToSend,
          language: selectedLanguage,
        }),
      });

      if (!response.ok) throw new Error('Failed to fetch assistant response');

      const data = await response.json();
      const answerText = data.answer || 'I am having trouble answering right now. Please try again.';

      const botMsgId = `bot-${Date.now()}`;
      const botMsg: ChatMessage = {
        id: botMsgId,
        sender: 'assistant',
        text: answerText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language: selectedLanguage,
      };

      setMessages((prev) => [...prev, botMsg]);

      // 2. Optional Audio TTS generation
      try {
        const ttsRes = await fetch('/api/ai/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: answerText }),
        });

        if (ttsRes.ok) {
          const ttsData = await ttsRes.json();
          if (ttsData.audioBase64) {
            setMessages((prev) =>
              prev.map((m) => (m.id === botMsgId ? { ...m, audioBase64: ttsData.audioBase64 } : m))
            );
            // Play automatically
            playAudio(ttsData.audioBase64, botMsgId);
          }
        }
      } catch (audioErr) {
        console.warn('TTS playback skipped:', audioErr);
      }
    } catch (err) {
      console.error('Assistant error:', err);
    } finally {
      setIsThinking(false);
    }
  };

  // Play audio from base64
  const playAudio = (base64Data: string, msgId: string) => {
    if (playingAudioId === msgId && audioRef.current) {
      audioRef.current.pause();
      setPlayingAudioId(null);
      return;
    }

    try {
      const audioUrl = `data:audio/wav;base64,${base64Data}`;
      if (audioRef.current) {
        audioRef.current.pause();
      }
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      setPlayingAudioId(msgId);

      audio.onended = () => setPlayingAudioId(null);
      audio.play().catch((e) => console.log('Audio playback error:', e));
    } catch (e) {
      console.error('Failed to play audio:', e);
    }
  };

  return (
    <div className="space-y-6 text-[#2d3a31]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2d4f3c] to-[#1e2e25] border border-[#2d4036] rounded-2xl p-6 shadow-md text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#a4d65e] text-xs font-bold uppercase tracking-widest mb-1">
              <Bot className="w-4 h-4" /> Gemini Voice Advisor
            </div>
            <h1 className="text-2xl font-black text-white">
              AI Voice & Regional Language Agricultural Assistant
            </h1>
            <p className="text-[#c5d8cb] text-xs sm:text-sm mt-1">
              Ask questions naturally in English, Hindi, Marathi, Telugu, Tamil, or Punjabi via typing or speech dictation.
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-[#1e2e25]/90 p-2 rounded-xl border border-[#3b614b] text-xs text-white shrink-0">
            <Globe className="w-4 h-4 text-[#a4d65e]" />
            <select
              value={selectedLanguage}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="bg-transparent font-bold focus:outline-none cursor-pointer text-[#a4d65e]"
            >
              <option value="English" className="bg-[#1e2e25] text-white">English</option>
              <option value="Hindi" className="bg-[#1e2e25] text-white">हिंदी (Hindi)</option>
              <option value="Marathi" className="bg-[#1e2e25] text-white">मराठी (Marathi)</option>
              <option value="Telugu" className="bg-[#1e2e25] text-white">తెలుగు (Telugu)</option>
              <option value="Tamil" className="bg-[#1e2e25] text-white">தமிழ் (Tamil)</option>
              <option value="Punjabi" className="bg-[#1e2e25] text-white">ਪੰਜਾਬੀ (Punjabi)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Chat Window */}
      <div className="bg-white border border-gray-200/90 rounded-2xl shadow-xs flex flex-col h-[520px]">
        {/* Suggested Quick Questions */}
        <div className="p-3 bg-[#f8faf9] border-b border-gray-200 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-extrabold text-[#5c6f62] shrink-0">Try asking:</span>
          {SAMPLE_QUESTIONS.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="px-2.5 py-1 bg-white hover:bg-[#e8ede9] text-[#1e2e25] text-xs font-bold rounded-lg whitespace-nowrap transition-colors border border-gray-200 shrink-0"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Message List */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isUser
                      ? 'bg-[#1e2e25] text-white'
                      : 'bg-[#a4d65e] text-[#1e2e25] shadow-xs'
                  }`}
                >
                  {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>

                <div
                  className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2 font-medium ${
                    isUser
                      ? 'bg-[#1e2e25] text-white rounded-tr-none'
                      : 'bg-[#f8faf9] border border-gray-200/90 text-[#1e2e25] rounded-tl-none'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  <div className="flex items-center justify-between text-[10px] text-[#5c6f62] pt-1 border-t border-gray-200/80">
                    <span>{msg.timestamp}</span>

                    {/* Audio TTS Player Button */}
                    {!isUser && msg.audioBase64 && (
                      <button
                        onClick={() => playAudio(msg.audioBase64!, msg.id)}
                        className="flex items-center space-x-1 px-2 py-0.5 rounded bg-[#f0f9ea] text-[#2d4f3c] border border-[#c4e8aa] hover:bg-[#e2f3d8] transition-colors font-bold"
                      >
                        {playingAudioId === msg.id ? (
                          <>
                            <VolumeX className="w-3 h-3 text-[#2d4f3c] animate-pulse" />
                            <span>Stop Voice</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3 h-3 text-[#2d4f3c]" />
                            <span>Listen Audio</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {isThinking && (
            <div className="flex items-center space-x-3 text-xs text-[#2d4f3c] font-bold">
              <Bot className="w-5 h-5 animate-spin" />
              <span>Gemini AI is analyzing agricultural records & crafting response...</span>
            </div>
          )}
        </div>

        {/* Input Controls Footer */}
        <div className="p-4 bg-[#f8faf9] border-t border-gray-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            {/* Mic Speech Dictation Button */}
            <button
              type="button"
              onClick={toggleVoiceRecognition}
              className={`p-3 rounded-xl transition-all ${
                isListening
                  ? 'bg-rose-600 text-white animate-bounce ring-4 ring-rose-500/40'
                  : 'bg-white hover:bg-[#e8ede9] text-[#1e2e25] border border-gray-200'
              }`}
              title={isListening ? 'Listening... Speak now' : 'Click to Speak (Voice dictation)'}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5 text-[#2d4f3c]" />}
            </button>

            {/* Input Field */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                isListening
                  ? 'Listening to your voice...'
                  : `Ask in ${selectedLanguage} (e.g. "Why are leaves turning yellow?")`
              }
              className="flex-1 py-3 px-4 bg-white border border-gray-200 rounded-xl text-xs sm:text-sm text-[#1e2e25] font-semibold placeholder-[#5c6f62] focus:outline-none focus:border-[#2d4f3c]"
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!inputText.trim() || isThinking}
              className="p-3 bg-[#a4d65e] hover:bg-[#93c74d] text-[#1e2e25] font-extrabold rounded-xl transition-colors disabled:opacity-50 shadow-2xs"
            >
              <Send className="w-5 h-5 text-[#1e2e25]" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
