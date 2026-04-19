const Anthropic = require('@anthropic-ai/sdk');

let anthropicClient = null;

function getClient() {
  if (!anthropicClient) {
    anthropicClient = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
  }
  return anthropicClient;
}

/**
 * Call Claude API with system + user prompt
 */
async function callLLM(systemPrompt, userPrompt, maxTokens = 1024) {
  const client = getClient();

  const response = await client.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: maxTokens,
    system: systemPrompt,
    messages: [
      { role: 'user', content: userPrompt }
    ],
  });

  return response.content[0].text;
}

module.exports = { callLLM };
