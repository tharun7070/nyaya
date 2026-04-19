import { useState } from 'react';
import { Search, BookOpen, MapPin, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import { searchLaws } from '../utils/api';

const CATEGORY_COLORS = {
  criminal: { bg: 'bg-red-500/10', border: 'border-red-500/20', text: 'text-red-400', label: 'Criminal' },
  civil: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400', label: 'Civil' },
  fundamental_rights: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-400', label: 'Fundamental Rights' },
  procedural: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', text: 'text-yellow-400', label: 'Procedural' },
  labour: { bg: 'bg-green-500/10', border: 'border-green-500/20', text: 'text-green-400', label: 'Labour' },
};

const POPULAR_SEARCHES = [
  'IPC 420', 'IPC 302', 'IPC 354', 'Article 21', 'RTI', 'Consumer rights',
  'Domestic violence', 'Bail rights', 'FIR rights', 'Cyber crime',
];

function LawCard({ law }) {
  const [expanded, setExpanded] = useState(false);
  const cat = CATEGORY_COLORS[law.category] || CATEGORY_COLORS.civil;

  return (
    <div className="law-card rounded-xl overflow-hidden animate-fade-in">
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <span className="font-mono text-sm font-bold text-saffron-400">{law.act} §{law.section}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${cat.bg} ${cat.border} border ${cat.text} font-medium`}>
                {cat.label}
              </span>
            </div>
            <h3 className="font-semibold text-white text-sm">{law.title}</h3>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex-shrink-0 p-1.5 text-[#7c8296] hover:text-white hover:bg-white/5 rounded-lg transition-all"
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        <p className={`text-xs text-[#9ca3af] leading-relaxed mt-2 ${!expanded ? 'line-clamp-2' : ''}`}>
          {law.description}
        </p>

        {expanded && (
          <div className="mt-3 pt-3 border-t border-[#252836] animate-fade-in">
            <div className="flex items-start gap-1.5">
              <MapPin size={12} className="text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-[10px] text-green-400 uppercase font-semibold tracking-wider">Authority / Where to File</span>
                <p className="text-xs text-[#c8cad5] mt-0.5">{law.authority}</p>
              </div>
            </div>

            {law.keywords && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {law.keywords.slice(0, 6).map(kw => (
                  <span key={kw} className="text-[10px] px-2 py-0.5 bg-[#0c0e15] border border-[#252836] rounded-full text-[#7c8296]">
                    {kw}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function LawSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (q = query) => {
    if (!q.trim()) return;
    setLoading(true);
    setError('');
    setSearched(true);
    try {
      const data = await searchLaws(q.trim());
      setResults(data.results || []);
    } catch (err) {
      setError('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSearch = (term) => {
    setQuery(term);
    handleSearch(term);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-white mb-1">Law Search</h2>
        <p className="text-sm text-[#7c8296]">Search IPC, CrPC, Constitution, RTI and more</p>
      </div>

      {/* Search input */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 flex items-center gap-2 bg-[#13151f] border border-[#252836] focus-within:border-saffron-500/50 rounded-xl px-4 py-2.5 transition-all">
          <Search size={16} className="text-[#7c8296] flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            placeholder="e.g. IPC 420, bail, consumer rights, RTI..."
            className="flex-1 bg-transparent text-sm text-white placeholder-[#4a4e5e] outline-none"
          />
        </div>
        <button
          onClick={() => handleSearch()}
          disabled={!query.trim() || loading}
          className="px-4 py-2.5 bg-saffron-500 hover:bg-saffron-600 disabled:opacity-50 text-white font-semibold rounded-xl transition-colors flex items-center gap-2"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
          <span className="hidden sm:inline">Search</span>
        </button>
      </div>

      {/* Popular searches */}
      {!searched && (
        <div>
          <p className="text-xs text-[#7c8296] mb-2.5 uppercase tracking-wider font-medium">Popular Searches</p>
          <div className="flex flex-wrap gap-2">
            {POPULAR_SEARCHES.map(term => (
              <button
                key={term}
                onClick={() => handleQuickSearch(term)}
                className="text-xs px-3 py-1.5 bg-[#13151f] border border-[#252836] hover:border-saffron-500/50 hover:text-saffron-400 text-[#9ca3af] rounded-full transition-all"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      {/* Results */}
      {searched && !loading && (
        <div className="space-y-3 mt-4">
          {results.length > 0 ? (
            <>
              <p className="text-xs text-[#7c8296]">{results.length} result{results.length !== 1 ? 's' : ''} found</p>
              {results.map(law => <LawCard key={law.id} law={law} />)}
            </>
          ) : (
            <div className="text-center py-10">
              <BookOpen size={32} className="text-[#3a3d4a] mx-auto mb-3" />
              <p className="text-[#7c8296] text-sm">No laws found for "{query}"</p>
              <p className="text-[#4a4e5e] text-xs mt-1">Try different keywords or use the Legal Q&A tab for complex questions</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
