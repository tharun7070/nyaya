const express = require('express');
const router = express.Router();
const templates = require('../database/templates.json');

/**
 * GET /api/documents/types
 * List available document types
 */
router.get('/types', (req, res) => {
  const types = Object.entries(templates.templates).map(([key, val]) => ({
    id: key,
    title: val.title,
    fields: val.fields,
  }));
  res.json({ success: true, types });
});

/**
 * POST /api/documents/generate
 * Generate a document from template + user data
 * Template-based, NOT AI hallucination
 */
router.post('/generate', (req, res) => {
  try {
    const { type, fields } = req.body;

    if (!type || !templates.templates[type]) {
      return res.status(400).json({ error: 'Invalid document type' });
    }

    const template = templates.templates[type];
    let document = template.template;

    // Fill in template variables
    const today = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const data = { date: today, ...fields };

    // Replace {{field}} placeholders
    Object.entries(data).forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      document = document.replace(regex, value || `[${key.toUpperCase()}]`);
    });

    // Find any unfilled placeholders
    const unfilled = [...document.matchAll(/{{(\w+)}}/g)].map(m => m[1]);

    res.json({
      success: true,
      document,
      title: template.title,
      unfilledFields: [...new Set(unfilled)],
    });
  } catch (error) {
    console.error('Document generation error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
