const express = require('express');
const router = express.Router();
const { retrieveLegalContext, suggestAuthority } = require('../utils/retrieval');
const { buildLegalPrompt } = require('../utils/promptBuilder');
const { callLLM } = require('../utils/llmClient');

/**
 * POST /api/chat
 * Main legal Q&A endpoint
 */
router.post('/', async (req, res) => {
  try {
    const { query, language = 'en' } = req.body;

    if (!query || query.trim().length === 0) {
      return res.status(400).json({ error: 'Query is required' });
    }

    // Step 1: Keyword-based retrieval (no embeddings)
    const retrievedLaws = retrieveLegalContext(query, 3);

    // Step 2: Rule-based authority suggestion
    const authorityInfo = suggestAuthority(query);

    // Step 3: Build prompt with retrieved context
    const { systemPrompt, userPrompt } = buildLegalPrompt(query, retrievedLaws, language);

    // Step 4: Call LLM
    const llmResponse = await callLLM(systemPrompt, userPrompt, 1024);

    res.json({
      success: true,
      query,
      answer: llmResponse,
      sources: retrievedLaws.map(l => ({
        act: l.act,
        section: l.section,
        title: l.title,
        score: l.score,
      })),
      authority: authorityInfo,
      language,
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      error: 'Failed to process your query',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

/**
 * POST /api/chat/search
 * Pure law search without LLM explanation
 */
router.post('/search', (req, res) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: 'Query is required' });

    const results = retrieveLegalContext(query, 5);
    res.json({ success: true, results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
