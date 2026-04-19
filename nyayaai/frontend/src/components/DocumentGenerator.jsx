import { useState, useEffect } from 'react';
import { FileText, Download, Copy, Check, ChevronRight, Loader2, AlertCircle } from 'lucide-react';
import { getDocumentTypes, generateDocument } from '../utils/api';

const DOC_ICONS = {
  rti: '📄',
  fir: '🚔',
  consumer_complaint: '⚖️',
  legal_notice: '📮',
};

const FIELD_LABELS = {
  applicant_name: 'Your Full Name',
  applicant_address: 'Your Address',
  applicant_phone: 'Your Phone Number',
  authority_name: 'Authority Name (e.g. Municipal Corporation)',
  authority_address: 'Authority Address',
  information_sought: 'What information do you want? (be specific)',
  period: 'Period (e.g. Jan 2024 to Dec 2024)',
  complainant_name: 'Your Full Name',
  complainant_address: 'Your Address',
  complainant_phone: 'Your Phone Number',
  police_station: 'Police Station Name',
  incident_date: 'Date & Time of Incident',
  incident_place: 'Place of Incident',
  accused_name: 'Name of Accused (if known)',
  accused_description: 'Description of Accused',
  incident_description: 'Describe what happened (in detail)',
  incident_description_short: 'Brief one-line description of incident',
  witnesses: 'Names of Witnesses (if any)',
  opposite_party_name: 'Company / Person Name',
  opposite_party_address: 'Their Address / Website',
  product_service: 'Product or Service purchased',
  purchase_date: 'Date of Purchase',
  issue_description: 'Describe the problem in detail',
  relief_sought: 'What do you want? (e.g. Full refund of Rs. XXXX)',
  amount: 'Amount Paid (₹)',
  sender_name: 'Your Name',
  sender_address: 'Your Address',
  sender_phone: 'Your Phone',
  recipient_name: 'Recipient Name',
  recipient_address: 'Recipient Address',
  subject: 'Subject of Notice',
  facts: 'Facts of the matter',
  demand: 'What you are demanding',
  deadline: 'Days to respond (e.g. 15)',
};

export default function DocumentGenerator() {
  const [docTypes, setDocTypes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [fieldValues, setFieldValues] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [loadingTypes, setLoadingTypes] = useState(true);

  useEffect(() => {
    getDocumentTypes()
      .then(data => setDocTypes(data.types || []))
      .catch(() => setError('Failed to load document types'))
      .finally(() => setLoadingTypes(false));
  }, []);

  const handleSelectDoc = (docType) => {
    setSelected(docType);
    setFieldValues({});
    setResult(null);
    setError('');
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await generateDocument(selected.id, fieldValues);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Failed to generate document');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (result?.document) {
      navigator.clipboard.writeText(result.document);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!result?.document) return;
    const blob = new Blob([result.document], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selected.id}_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loadingTypes) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-saffron-400" size={28} />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-white mb-1">Legal Document Generator</h2>
        <p className="text-sm text-[#7c8296]">Template-based documents — no hallucination, accurate formats</p>
      </div>

      {/* Document Type Cards */}
      {!selected && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {docTypes.map(doc => (
            <button
              key={doc.id}
              onClick={() => handleSelectDoc(doc)}
              className="law-card rounded-xl p-4 text-left hover:border-saffron-500/50 group transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{DOC_ICONS[doc.id] || '📋'}</span>
                <ChevronRight size={16} className="text-[#3a3d4a] group-hover:text-saffron-400 transition-colors" />
              </div>
              <h3 className="font-semibold text-white text-sm mb-1">{doc.title}</h3>
              <p className="text-xs text-[#7c8296]">{doc.fields.length} fields to fill</p>
            </button>
          ))}
        </div>
      )}

      {/* Form */}
      {selected && !result && (
        <div className="animate-fade-in">
          <button
            onClick={() => setSelected(null)}
            className="flex items-center gap-1.5 text-sm text-[#7c8296] hover:text-white mb-4 transition-colors"
          >
            ← Back to documents
          </button>

          <div className="law-card rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">{DOC_ICONS[selected.id] || '📋'}</span>
              <div>
                <h3 className="font-semibold text-white">{selected.title}</h3>
                <p className="text-xs text-[#7c8296]">Fill in your details below</p>
              </div>
            </div>

            <div className="space-y-3">
              {selected.fields.map(field => (
                <div key={field}>
                  <label className="block text-xs font-medium text-[#9ca3af] mb-1.5">
                    {FIELD_LABELS[field] || field.replace(/_/g, ' ')}
                  </label>
                  {field === 'information_sought' || field === 'incident_description' || field === 'issue_description' || field === 'facts' ? (
                    <textarea
                      rows={3}
                      value={fieldValues[field] || ''}
                      onChange={e => setFieldValues(prev => ({ ...prev, [field]: e.target.value }))}
                      placeholder={`Enter ${(FIELD_LABELS[field] || field).toLowerCase()}...`}
                      className="w-full bg-[#0c0e15] border border-[#252836] rounded-lg px-3 py-2 text-sm text-white placeholder-[#4a4e5e] focus:outline-none focus:border-saffron-500/50 resize-none"
                    />
                  ) : (
                    <input
                      type="text"
                      value={fieldValues[field] || ''}
                      onChange={e => setFieldValues(prev => ({ ...prev, [field]: e.target.value }))}
                      placeholder={`Enter ${(FIELD_LABELS[field] || field).toLowerCase()}...`}
                      className="w-full bg-[#0c0e15] border border-[#252836] rounded-lg px-3 py-2 text-sm text-white placeholder-[#4a4e5e] focus:outline-none focus:border-saffron-500/50"
                    />
                  )}
                </div>
              ))}
            </div>

            {error && (
              <div className="mt-3 flex items-center gap-2 text-sm text-red-400">
                <AlertCircle size={14} />
                {error}
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="mt-5 w-full flex items-center justify-center gap-2 bg-saffron-500 hover:bg-saffron-600 disabled:opacity-50 text-white font-semibold py-2.5 rounded-xl transition-colors"
            >
              {loading ? (
                <><Loader2 size={16} className="animate-spin" /> Generating...</>
              ) : (
                <><FileText size={16} /> Generate Document</>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="animate-fade-in">
          <button
            onClick={() => setResult(null)}
            className="flex items-center gap-1.5 text-sm text-[#7c8296] hover:text-white mb-4 transition-colors"
          >
            ← Edit details
          </button>

          <div className="law-card rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#252836]">
              <div className="flex items-center gap-2">
                <FileText size={15} className="text-saffron-400" />
                <span className="text-sm font-semibold text-white">{result.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[#252836] hover:border-saffron-500/50 text-[#9ca3af] hover:text-white transition-all"
                >
                  {copied ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy</>}
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-saffron-500/15 border border-saffron-500/30 text-saffron-400 hover:bg-saffron-500/25 transition-all"
                >
                  <Download size={12} /> Download
                </button>
              </div>
            </div>

            <div className="p-4 max-h-96 overflow-y-auto">
              <pre className="document-preview">{result.document}</pre>
            </div>

            {result.unfilledFields?.length > 0 && (
              <div className="px-4 py-3 border-t border-amber-500/20 bg-amber-500/5">
                <p className="text-xs text-amber-400 flex items-center gap-1.5">
                  <AlertCircle size={12} />
                  Please fill in manually: {result.unfilledFields.map(f => FIELD_LABELS[f] || f).join(', ')}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
