const legalData = require('../database/legal_data.json');

/**
 * Simple keyword-based retrieval - NO embeddings, NO vectors
 * Scores each law entry by keyword overlap with the query
 */
function retrieveLegalContext(query, topK = 3) {
  const normalizedQuery = query.toLowerCase().trim();
  
  // Extract tokens from query
  const queryTokens = normalizedQuery
    .replace(/[^a-z0-9\s]/gi, ' ')
    .split(/\s+/)
    .filter(t => t.length > 2);

  const scored = legalData.laws.map(law => {
    let score = 0;
    const searchable = [
      law.act,
      law.section,
      law.title,
      law.description,
      ...(law.keywords || [])
    ].join(' ').toLowerCase();

    // Exact phrase match - highest weight
    if (searchable.includes(normalizedQuery)) score += 20;

    // Section number exact match (e.g. "420", "354", "498a")
    const sectionMatch = normalizedQuery.match(/\b(\d{2,3}[a-z]?)\b/i);
    if (sectionMatch && law.section.toLowerCase().includes(sectionMatch[1].toLowerCase())) {
      score += 15;
    }

    // Keyword matches
    (law.keywords || []).forEach(kw => {
      const kwLower = kw.toLowerCase();
      if (normalizedQuery.includes(kwLower)) score += 8;
      if (kwLower.includes(normalizedQuery)) score += 6;
    });

    // Token-level matches
    queryTokens.forEach(token => {
      if (searchable.includes(token)) score += 2;
    });

    // Act name match
    if (normalizedQuery.includes(law.act.toLowerCase())) score += 5;

    // Category match boosts
    const categoryBoosts = {
      'fir|police|arrest|complaint|cognizable': 'procedural',
      'consumer|refund|product|service|defect': 'civil',
      'rights|fundamental|freedom|article': 'fundamental_rights',
      'worker|salary|wages|employer': 'labour',
    };
    Object.entries(categoryBoosts).forEach(([pattern, cat]) => {
      if (new RegExp(pattern, 'i').test(normalizedQuery) && law.category === cat) {
        score += 3;
      }
    });

    return { ...law, score };
  });

  return scored
    .filter(l => l.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

/**
 * Rule-based authority suggestion
 */
function suggestAuthority(query) {
  const q = query.toLowerCase();

  if (/consumer|product|defect|refund|service|shopping|online|amazon|flipkart/.test(q)) {
    return {
      authority: 'Consumer Forum',
      steps: [
        'District Consumer Disputes Redressal Commission (claim up to ₹1 Crore)',
        'State Consumer Commission (claim ₹1Cr–₹10Cr)',
        'National Consumer Commission (claim above ₹10Cr)',
      ],
      tip: 'File online at edaakhil.nic.in. Keep all bills and correspondence.',
    };
  }
  if (/rti|information|government|department|public/.test(q)) {
    return {
      authority: 'RTI Authority',
      steps: [
        'Central/State Public Information Officer (CPIO/SPIO)',
        'First Appellate Authority (if not satisfied in 30 days)',
        'Central/State Information Commission',
      ],
      tip: 'File RTI online at rtionline.gov.in for central government.',
    };
  }
  if (/labour|salary|wages|employer|worker|dismissal|retrenchment/.test(q)) {
    return {
      authority: 'Labour Department',
      steps: [
        'Labour Commissioner',
        'Labour Court',
        'High Court (in cases of grave injustice)',
      ],
      tip: 'Collect all salary slips, appointment letters as evidence.',
    };
  }
  if (/property|land|rent|landlord|tenant|boundary|encroachment/.test(q)) {
    return {
      authority: 'Civil Court',
      steps: [
        'Civil Court (district-level) for property disputes',
        'Revenue Court / Tehsildar for land records',
        'Rent Controller for rent disputes',
      ],
      tip: 'Keep all documents, sale deeds, and receipts safely.',
    };
  }
  if (/cyber|online fraud|hacking|phishing|internet|social media/.test(q)) {
    return {
      authority: 'Cyber Crime Cell',
      steps: [
        'Report at cybercrime.gov.in (National Cyber Crime Reporting Portal)',
        'Cyber Crime Police Station',
        'Regular Police Station (if no cyber cell nearby)',
      ],
      tip: 'Take screenshots immediately. Do not delete evidence.',
    };
  }
  if (/domestic violence|wife|husband|dowry|498|cruelty/.test(q)) {
    return {
      authority: 'Protection Officer / Magistrate',
      steps: [
        'Protection Officer (appointed under DV Act)',
        'Magistrate Court for Protection Orders',
        'Police Station for IPC 498A complaint',
      ],
      tip: "You can approach a women's help center for free assistance.",
    };
  }
  if (/fir|police|arrest|murder|theft|rape|robbery|assault/.test(q)) {
    return {
      authority: 'Police Station',
      steps: [
        'Local Police Station (FIR registration)',
        'Magistrate Court (if police refuse to register FIR)',
        'Judicial Magistrate under Section 156(3) CrPC',
      ],
      tip: 'If police refuse to register FIR, send complaint to SP by registered post or approach Magistrate.',
    };
  }

  return {
    authority: 'Civil/Criminal Court',
    steps: [
      'Consult a lawyer to identify correct forum',
      'District Court (for most civil and criminal cases)',
      'High Court (for writ petitions and serious matters)',
      'Supreme Court (constitutional matters)',
    ],
    tip: 'Free legal aid is available at District Legal Services Authority (DLSA).',
  };
}

module.exports = { retrieveLegalContext, suggestAuthority };
