import { useState, useRef, useEffect } from 'react';
import { Scale, Sparkles } from 'lucide-react';
import ChatInput from '../components/ChatInput';
import { UserMessage, AIMessage, LoadingMessage, ErrorMessage } from '../components/MessageBubble';
import { askLegalQuestion } from '../utils/api';
import { QUICK_QUESTIONS, getUIText } from '../utils/languages';

export default function ChatPage({ language }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const ui = getUIText(language);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (query) => {
    setMessages(prev => [...prev, { type: 'user', text: query, id: Date.now() }]);
    setLoading(true);

    try {
      const data = await askLegalQuestion(query, language);
      setMessages(prev => [...prev, {
        type: 'ai',
        id: Date.now(),
        answer: data.answer,
        sources: data.sources,
        authority: data.authority,
      }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        type: 'error',
        id: Date.now(),
        text: err.message || 'Failed to get answer. Please check if the backend is running.',
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickQuestion = (q) => {
    const text = language === 'hi' ? q.hi : q.en;
    handleSend(text);
  };

  const isEmpty = messages.length === 0;

  return (
    <div className="flex flex-col h-[calc(100vh-57px)]">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto">
        {isEmpty ? (
          // Welcome screen
          <div className="max-w-3xl mx-auto px-4 py-10 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-saffron-500 to-saffron-700 flex items-center justify-center shadow-2xl shadow-saffron-900/40 mb-5">
              <Scale size={30} className="text-white" />
            </div>

            <h1 className="font-display text-3xl font-bold text-white mb-2">
              न्याय की आवाज़
            </h1>
            <p className="text-[#7c8296] text-base mb-1">Your voice for justice</p>
            <p className="text-sm text-[#5a5e72] mb-8 max-w-sm">
              Ask any legal question in your language. Know your rights under Indian law.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {[
                '⚖️ IPC & CrPC Sections',
                '🏛️ Constitutional Rights',
                '📄 Generate Documents',
                '🗺️ Find Right Authority',
                '🎤 Voice Input',
                '🌐 7 Languages',
              ].map(f => (
                <span key={f} className="text-xs px-3 py-1.5 bg-[#13151f] border border-[#252836] text-[#9ca3af] rounded-full">
                  {f}
                </span>
              ))}
            </div>

            {/* Quick questions */}
            <div className="w-full max-w-lg">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={13} className="text-saffron-400" />
                <p className="text-xs text-[#7c8296] uppercase tracking-wider font-medium">{ui.quickQuestions}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {QUICK_QUESTIONS.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickQuestion(q)}
                    className="text-left text-sm px-4 py-3 bg-[#13151f] hover:bg-[#1a1d27] border border-[#252836] hover:border-saffron-500/40 rounded-xl text-[#c8cad5] hover:text-white transition-all group"
                  >
                    <span className="group-hover:text-saffron-400 transition-colors">→</span>{' '}
                    {language === 'hi' ? q.hi : q.en}
                  </button>
                ))}
              </div>
            </div>

            {/* Free legal aid banner */}
            <div className="mt-8 w-full max-w-lg p-3.5 rounded-xl bg-india-green/10 border border-india-green/20 text-sm text-green-400">
              🏛️ Free legal aid is available at your <strong className="text-green-300">District Legal Services Authority (DLSA)</strong>
            </div>
          </div>
        ) : (
          // Messages
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
            {messages.map(msg => {
              if (msg.type === 'user') return <UserMessage key={msg.id} text={msg.text} />;
              if (msg.type === 'ai') return <AIMessage key={msg.id} message={msg} />;
              if (msg.type === 'error') return <ErrorMessage key={msg.id} text={msg.text} />;
              return null;
            })}
            {loading && <LoadingMessage />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <ChatInput onSend={handleSend} loading={loading} language={language} />
    </div>
  );
}
