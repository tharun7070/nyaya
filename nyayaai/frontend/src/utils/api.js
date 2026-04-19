const BASE_URL = import.meta.env.VITE_API_URL || '/api';

export async function askLegalQuestion(query, language = 'en') {
  const res = await fetch(`${BASE_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, language }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to get answer');
  }
  return res.json();
}

export async function searchLaws(query) {
  const res = await fetch(`${BASE_URL}/chat/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) throw new Error('Search failed');
  return res.json();
}

export async function getDocumentTypes() {
  const res = await fetch(`${BASE_URL}/documents/types`);
  if (!res.ok) throw new Error('Failed to load document types');
  return res.json();
}

export async function generateDocument(type, fields) {
  const res = await fetch(`${BASE_URL}/documents/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, fields }),
  });
  if (!res.ok) throw new Error('Document generation failed');
  return res.json();
}
