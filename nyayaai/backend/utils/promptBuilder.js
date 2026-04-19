/**
 * Build the system + user prompt for the LLM
 * Context comes from keyword-based retrieval, NOT hallucination
 */
function buildLegalPrompt(userQuery, retrievedLaws, language = 'en') {
  const langInstructions = {
    en: 'Respond in English.',
    hi: 'Respond in Hindi (हिंदी में जवाब दें). Use simple, everyday Hindi that a common person can understand.',
    te: 'Respond in Telugu (తెలుగులో సమాధానం ఇవ్వండి). Use simple Telugu.',
    ta: 'Respond in Tamil (தமிழில் பதில் அளிக்கவும்). Use simple Tamil.',
    bn: 'Respond in Bengali (বাংলায় উত্তর দিন).',
    mr: 'Respond in Marathi (मराठीत उत्तर द्या).',
    kn: 'Respond in Kannada (ಕನ್ನಡದಲ್ಲಿ ಉತ್ತರ ನೀಡಿ).',
  };

  const langInstruction = langInstructions[language] || langInstructions.en;

  const contextBlock = retrievedLaws.length > 0
    ? retrievedLaws.map((law, i) =>
        `[Law ${i + 1}]\nAct: ${law.act}\nSection: ${law.section}\nTitle: ${law.title}\nDescription: ${law.description}\nAuthority: ${law.authority}`
      ).join('\n\n')
    : 'No specific law section found in the database for this query.';

  const systemPrompt = `You are NyayaAI, a compassionate and knowledgeable Indian legal assistant. Your job is to help ordinary Indian citizens understand their legal rights and options in plain, simple language.

STRICT RULES:
1. ONLY use the provided legal context to answer. Do NOT hallucinate or invent laws.
2. Be empathetic - many users are in difficult situations.
3. Always suggest professional legal help for serious matters.
4. Mention free legal aid at DLSA (District Legal Services Authority) when relevant.
5. Keep explanations simple - avoid complex legal jargon.
6. ${langInstruction}

FORMAT your response as:
- Start with a brief, clear answer to the question
- Explain the relevant law in simple terms
- Mention what the person can DO (action steps)
- End with: "Free legal help is available at your District Legal Services Authority (DLSA)."`;

  const userPrompt = `User's Question: ${userQuery}

Relevant Legal Context from Database:
${contextBlock}

Please explain this to the user in simple terms. ${langInstruction}`;

  return { systemPrompt, userPrompt };
}

/**
 * Build prompt for document generation guidance
 */
function buildDocumentPrompt(docType, userDetails) {
  return {
    systemPrompt: `You are a legal document assistant. Help fill template placeholders based on user-provided information. Be precise and factual. Only use information provided.`,
    userPrompt: `Document Type: ${docType}\nUser Details: ${JSON.stringify(userDetails)}\n\nConfirm the document details and provide any missing fields the user should fill in manually.`
  };
}

module.exports = { buildLegalPrompt, buildDocumentPrompt };
