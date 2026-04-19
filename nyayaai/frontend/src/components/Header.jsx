import { useState } from 'react';
import { Scale, Globe, ChevronDown, Menu, X } from 'lucide-react';
import { LANGUAGES } from '../utils/languages';

export default function Header({ language, onLanguageChange, activeTab, onTabChange }) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

  const tabs = [
    { id: 'chat', label: 'Legal Q&A' },
    { id: 'documents', label: 'Documents' },
    { id: 'search', label: 'Law Search' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0c0e15]/95 backdrop-blur-md border-b border-[#252836]">
      {/* Tricolor top bar */}
      <div className="tricolor-bar" />

      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-saffron-500 to-saffron-700 flex items-center justify-center shadow-lg shadow-saffron-900/40">
              <Scale size={17} className="text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-white leading-none">NyayaAI</span>
              <span className="hidden sm:block text-[10px] text-[#7c8296] leading-none mt-0.5">न्याय • Justice • న్యాయం</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-saffron-500/15 text-saffron-400 border border-saffron-500/30'
                    : 'text-[#7c8296] hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#252836] bg-[#13151f] text-sm text-white hover:border-saffron-500/50 transition-colors"
              >
                <Globe size={13} className="text-saffron-400" />
                <span className="hidden sm:inline">{currentLang.native}</span>
                <span className="sm:hidden">{currentLang.code.toUpperCase()}</span>
                <ChevronDown size={12} className={`text-[#7c8296] transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>

              {langOpen && (
                <div className="absolute right-0 top-full mt-1 w-44 bg-[#13151f] border border-[#252836] rounded-xl shadow-2xl shadow-black/50 overflow-hidden z-50 animate-fade-in">
                  {LANGUAGES.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => { onLanguageChange(lang.code); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-white/5 transition-colors flex items-center gap-2 ${
                        language === lang.code ? 'text-saffron-400 bg-saffron-500/10' : 'text-[#c8cad5]'
                      }`}
                    >
                      <span className="text-base">{lang.flag}</span>
                      <div>
                        <div className="font-medium">{lang.native}</div>
                        <div className="text-[10px] text-[#7c8296]">{lang.label}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile menu */}
            <button
              className="md:hidden p-1.5 text-[#7c8296] hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-3 animate-fade-in flex gap-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => { onTabChange(tab.id); setMobileMenuOpen(false); }}
                className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-saffron-500/15 text-saffron-400 border border-saffron-500/30'
                    : 'text-[#7c8296] border border-[#252836]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Click outside to close lang dropdown */}
      {langOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
      )}
    </header>
  );
}
