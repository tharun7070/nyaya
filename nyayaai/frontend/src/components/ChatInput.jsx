import { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, Loader2 } from 'lucide-react';
import { getUIText } from '../utils/languages';

export default function ChatInput({ onSend, loading, language }) {
  const [value, setValue] = useState('');
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);
  const ui = getUIText(language);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;

      // Map language codes to BCP-47 tags
      const langMap = {
        en: 'en-IN', hi: 'hi-IN', te: 'te-IN', ta: 'ta-IN',
        bn: 'bn-IN', mr: 'mr-IN', kn: 'kn-IN',
      };
      recognition.lang = langMap[language] || 'en-IN';

      recognition.onresult = (e) => {
        const transcript = Array.from(e.results)
          .map(r => r[0].transcript)
          .join('');
        setValue(transcript);
      };

      recognition.onend = () => setListening(false);
      recognition.onerror = () => setListening(false);

      recognitionRef.current = recognition;
    }
  }, [language]);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
    }
  }, [value]);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || loading) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleMic = () => {
    if (!recognitionRef.current) return;
    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      setValue('');
      recognitionRef.current.start();
      setListening(true);
    }
  };

  // Text-to-speech for last response
  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const langMap = { en: 'en-IN', hi: 'hi-IN', te: 'te-IN', ta: 'ta-IN', bn: 'bn-IN', mr: 'mr-IN', kn: 'kn-IN' };
      utter.lang = langMap[language] || 'en-IN';
      utter.rate = 0.9;
      window.speechSynthesis.speak(utter);
    }
  };

  return (
    <div className="chat-input-container">
      <div className="max-w-3xl mx-auto">
        <div className={`flex items-end gap-2 bg-[#13151f] border rounded-2xl px-3 py-2.5 transition-all ${
          listening
            ? 'border-saffron-500/70 shadow-lg shadow-saffron-500/10'
            : 'border-[#252836] focus-within:border-saffron-500/50 focus-within:shadow-lg focus-within:shadow-saffron-900/20'
        }`}>
          {/* Mic button */}
          {speechSupported && (
            <button
              onClick={toggleMic}
              disabled={loading}
              title={listening ? ui.micStop : ui.micStart}
              className={`p-2 rounded-xl transition-all flex-shrink-0 ${
                listening
                  ? 'bg-saffron-500 text-white mic-active'
                  : 'text-[#7c8296] hover:text-saffron-400 hover:bg-saffron-500/10'
              }`}
            >
              {listening ? <MicOff size={17} /> : <Mic size={17} />}
            </button>
          )}

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={listening ? (ui.micStop || 'Listening...') : ui.placeholder}
            disabled={loading || listening}
            rows={1}
            className="flex-1 bg-transparent text-sm text-white placeholder-[#4a4e5e] resize-none outline-none leading-relaxed py-1 max-h-32"
          />

          {/* Send button */}
          <button
            onClick={handleSend}
            disabled={!value.trim() || loading}
            className={`p-2 rounded-xl transition-all flex-shrink-0 ${
              value.trim() && !loading
                ? 'bg-saffron-500 text-white hover:bg-saffron-600 shadow-lg shadow-saffron-900/30'
                : 'text-[#3a3d4a] cursor-not-allowed'
            }`}
          >
            {loading ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <Send size={17} />
            )}
          </button>
        </div>

        {listening && (
          <p className="text-center text-xs text-saffron-400 mt-1.5 animate-pulse-slow">
            🎤 {ui.micStop}
          </p>
        )}
      </div>
    </div>
  );
}
