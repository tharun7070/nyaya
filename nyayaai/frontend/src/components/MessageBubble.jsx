import { useState } from 'react';
import { Scale, MapPin, Copy, Check, BookOpen, AlertCircle } from 'lucide-react';

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 animate-fade-in">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-saffron-500 to-saffron-700 flex items-center justify-center flex-shrink-0 shadow-lg">
        <Scale size={14} className="text-white" />
      </div>
      <div className="chat-bubble-ai px-4 py-3 rounded-2xl rounded-tl-sm">
        <div className="flex items-center gap-1.5 h-5">
          <span className="w-1.5 h-1.5 rounded-full bg-saffron-400 typing-dot" />
          <span className="w-1.5 h-1.5 rounded-full bg-saffron-400 typing-dot" />
          <span className="w-1.5 h-1.5 rounded-full bg-saffron-400 typing-dot" />
        </div>
      </div>
    </div>
  );
}

function SourceCard({ source }) {
  return (
    <div className="law-card rounded-lg px-3 py-2 flex items-center gap-2">
      <BookOpen size={12} className="text-saffron-400 flex-shrink-0" />
      <div className="min-w-0">
        <span className="text-xs font-mono text-saffron-400">{source.act} §{source.section}</span>
        <span className="text-xs text-[#7c8296] ml-2 truncate">{source.title}</span>
      </div>
    </div>
  );
}

function AuthorityCard({ authority }) {
  return (
    <div className="mt-3 p-3 rounded-xl bg-india-green/10 border border-india-green/20">
      <div className="flex items-center gap-1.5 mb-2">
        <MapPin size={13} className="text-green-400" />
        <span className="text-xs font-semibold text-green-400 uppercase tracking-wider">Where to Go</span>
      </div>
      <div className="font-medium text-sm text-white mb-1.5">{authority.authority}</div>
      <ol className="space-y-1">
        {authority.steps.map((step, i) => (
          <li key={i} className="text-xs text-[#b0b4c4] flex gap-2">
            <span className="text-green-400 font-mono flex-shrink-0">{i + 1}.</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      {authority.tip && (
        <div className="mt-2 flex items-start gap-1.5 text-xs text-amber-400/80">
          <AlertCircle size={11} className="mt-0.5 flex-shrink-0" />
          <span>{authority.tip}</span>
        </div>
      )}
    </div>
  );
}

export function UserMessage({ text }) {
  return (
    <div className="flex justify-end animate-fade-in">
      <div className="chat-bubble-user px-4 py-2.5 max-w-[85%] md:max-w-[70%]">
        <p className="text-sm leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

export function AIMessage({ message }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.answer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Format answer text with basic markdown-like rendering
  const formatAnswer = (text) => {
    return text
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('**') && line.endsWith('**')) {
          return <h3 key={i} className="font-semibold text-white mt-2 mb-1">{line.slice(2, -2)}</h3>;
        }
        if (line.startsWith('- ') || line.startsWith('• ')) {
          return <li key={i} className="text-sm text-[#c8cad5] ml-1">{line.slice(2)}</li>;
        }
        if (/^\d+\.\s/.test(line)) {
          return <li key={i} className="text-sm text-[#c8cad5] ml-1 list-decimal">{line.replace(/^\d+\.\s/, '')}</li>;
        }
        if (line.trim() === '') return <div key={i} className="h-1" />;
        // Bold **text** inline
        const parts = line.split(/\*\*(.*?)\*\*/g);
        return (
          <p key={i} className="text-sm text-[#c8cad5] leading-relaxed">
            {parts.map((part, j) =>
              j % 2 === 1 ? <strong key={j} className="text-saffron-400 font-semibold">{part}</strong> : part
            )}
          </p>
        );
      });
  };

  return (
    <div className="flex items-start gap-3 animate-fade-in">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-saffron-500 to-saffron-700 flex items-center justify-center flex-shrink-0 shadow-lg shadow-saffron-900/30 mt-0.5">
        <Scale size={14} className="text-white" />
      </div>

      <div className="flex-1 min-w-0 max-w-[calc(100%-3rem)]">
        <div className="chat-bubble-ai rounded-2xl rounded-tl-sm px-4 py-3">
          <div className="ai-prose space-y-0.5">
            {formatAnswer(message.answer)}
          </div>

          {/* Source citations */}
          {message.sources && message.sources.length > 0 && (
            <div className="mt-3 pt-3 border-t border-[#252836]">
              <p className="text-[10px] text-[#7c8296] uppercase tracking-wider mb-2 font-medium">Legal Sources</p>
              <div className="space-y-1.5">
                {message.sources.slice(0, 3).map((src, i) => (
                  <SourceCard key={i} source={src} />
                ))}
              </div>
            </div>
          )}

          {/* Authority suggestion */}
          {message.authority && <AuthorityCard authority={message.authority} />}

          {/* Free legal aid footer */}
          <div className="mt-3 pt-2 border-t border-[#252836] text-[10px] text-[#5a5e72]">
            🏛️ Free legal aid available at District Legal Services Authority (DLSA)
          </div>
        </div>

        {/* Copy button */}
        <button
          onClick={handleCopy}
          className="mt-1 ml-2 flex items-center gap-1 text-[10px] text-[#5a5e72] hover:text-[#c8cad5] transition-colors"
        >
          {copied ? <><Check size={10} /> Copied</> : <><Copy size={10} /> Copy</>}
        </button>
      </div>
    </div>
  );
}

export function LoadingMessage() {
  return <TypingIndicator />;
}

export function ErrorMessage({ text }) {
  return (
    <div className="flex items-start gap-3 animate-fade-in">
      <div className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0">
        <AlertCircle size={14} className="text-red-400" />
      </div>
      <div className="chat-bubble-ai px-4 py-3 rounded-2xl rounded-tl-sm border-red-500/20">
        <p className="text-sm text-red-400">{text}</p>
      </div>
    </div>
  );
}
