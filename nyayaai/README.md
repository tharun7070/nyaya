# ⚖️ NyayaAI — Multilingual AI Legal Assistant for India

> **न्याय की आवाज़** • Your Voice for Justice

A production-ready, lightweight RAG-based legal assistant that helps Indian citizens understand their rights, look up laws, generate legal documents, and find the right legal authority — in 7 Indian languages.

---

## 🎯 What It Does

| Feature | Description |
|---|---|
| **Legal Q&A** | Ask any question about IPC, CrPC, Constitution, RTI, Consumer Rights |
| **Law Search** | Keyword-based search across 20+ legal sections |
| **Document Generator** | Generate RTI, FIR, Consumer Complaint, Legal Notice (template-based) |
| **Authority Finder** | Rule-based logic tells you exactly where to go |
| **Multilingual** | English, Hindi, Telugu, Tamil, Bengali, Marathi, Kannada |
| **Voice I/O** | Mic input (Web Speech API) + Text-to-speech output |

---

## 🧠 Architecture

```
User Input
    ↓
React Frontend (Vite + Tailwind)
    ↓ POST /api/chat
Express Backend (Node.js)
    ↓
Keyword-Based Retrieval (JSON, no embeddings, no vectors)
    ↓ Top 1–3 relevant legal sections
Prompt Builder (context-grounded, anti-hallucination)
    ↓
Claude API (claude-sonnet-4-5)
    ↓
Structured Response (answer + sources + authority)
    ↓
Frontend renders with law citations + authority card
```

**Why no vector DB?** For a legal assistant at MVP scale, keyword + section-number matching works better than embeddings for precise legal lookups (e.g., "IPC 420" → exact match, not approximate similarity).

---

## 📁 Project Structure

```
nyayaai/
├── backend/
│   ├── server.js              # Express app entry point
│   ├── package.json
│   ├── .env.example           # Copy to .env and add API key
│   ├── routes/
│   │   ├── chat.js            # POST /api/chat, POST /api/chat/search
│   │   └── documents.js       # GET /api/documents/types, POST /api/documents/generate
│   ├── utils/
│   │   ├── retrieval.js       # Keyword-based retrieval + authority logic
│   │   ├── promptBuilder.js   # LLM prompt construction
│   │   └── llmClient.js       # Claude API abstraction
│   └── database/
│       ├── legal_data.json    # IPC, CrPC, Constitution, RTI, Consumer law sections
│       └── templates.json     # RTI, FIR, Consumer complaint, Legal notice templates
│
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx            # Root with tab routing
│       ├── index.css          # Global styles + custom animations
│       ├── components/
│       │   ├── Header.jsx          # Nav + language selector
│       │   ├── MessageBubble.jsx   # User/AI/Error chat bubbles
│       │   ├── ChatInput.jsx       # Textarea + mic + send
│       │   ├── DocumentGenerator.jsx
│       │   └── LawSearch.jsx
│       ├── pages/
│       │   └── ChatPage.jsx   # Main Q&A chat interface
│       └── utils/
│           ├── api.js         # fetch wrappers for backend
│           └── languages.js   # Language config + UI text
│
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)

### 1. Clone / Download
```bash
cd nyayaai
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env and set: ANTHROPIC_API_KEY=your_key_here
npm install
npm run dev      # Starts on http://localhost:3001
```

### 3. Frontend Setup (new terminal)
```bash
cd frontend
npm install
npm run dev      # Starts on http://localhost:5173
```

### 4. Open Browser
Visit **http://localhost:5173** 🎉

---

## 🔌 API Reference

### `POST /api/chat`
Ask a legal question with AI explanation.
```json
Request:  { "query": "What is IPC 420?", "language": "hi" }
Response: {
  "answer": "...",
  "sources": [{ "act": "IPC", "section": "420", "title": "..." }],
  "authority": { "authority": "...", "steps": [...], "tip": "..." }
}
```

### `POST /api/chat/search`
Pure keyword search, no LLM.
```json
Request:  { "query": "bail rights" }
Response: { "results": [...] }
```

### `GET /api/documents/types`
List available document templates.

### `POST /api/documents/generate`
Generate a filled document.
```json
Request:  { "type": "rti", "fields": { "applicant_name": "...", ... } }
Response: { "document": "...", "unfilledFields": [...] }
```

---

## 📚 Legal Dataset

Currently includes 20 carefully written entries across:

- **IPC**: 302, 354, 375, 420, 498A, 504, 506
- **CrPC**: 41 (arrest), 154 (FIR), 167 (bail/default bail)
- **Constitution**: Articles 19, 21, 32, 226
- **Special Laws**: RTI Act, Consumer Protection Act, Domestic Violence Act, POSH Act, IT Act, Minimum Wages Act, Transfer of Property Act

### Adding More Laws
Edit `backend/database/legal_data.json`:
```json
{
  "id": "unique-id",
  "act": "IPC",
  "section": "406",
  "title": "Punishment for criminal breach of trust",
  "description": "Full legal text here...",
  "keywords": ["breach of trust", "406", "property"],
  "authority": "Police Station → Magistrate Court",
  "category": "criminal"
}
```

---

## 🌐 Language Support

| Code | Language | Voice Input |
|------|----------|-------------|
| `en` | English | ✅ en-IN |
| `hi` | हिंदी Hindi | ✅ hi-IN |
| `te` | తెలుగు Telugu | ✅ te-IN |
| `ta` | தமிழ் Tamil | ✅ ta-IN |
| `bn` | বাংলা Bengali | ✅ bn-IN |
| `mr` | मराठी Marathi | ✅ mr-IN |
| `kn` | ಕನ್ನಡ Kannada | ✅ kn-IN |

*Voice recognition requires Chrome/Edge browser.*

---

## 🚀 Production Deployment

### Environment Variables (Backend)
```env
ANTHROPIC_API_KEY=sk-ant-...
PORT=3001
FRONTEND_URL=https://yourdomain.com
NODE_ENV=production
```

### Deploy Options
- **Railway / Render**: Connect GitHub repo, set env vars, deploy both services
- **Vercel** (frontend) + **Railway** (backend): Set `VITE_API_URL=https://your-backend.railway.app/api` in frontend env

### Build Frontend for Production
```bash
cd frontend && npm run build
# Serve the dist/ folder with nginx or any static host
```

---

## 🎨 UI Highlights

- **Dark theme** with saffron (#FF9933) accent — India's national colors
- **Tricolor bar** at top (saffron, white, green)
- **ChatGPT-like** message interface with typed responses
- **Law source cards** with section citations
- **Authority cards** showing step-by-step where to go
- **Voice input** with animated mic pulse
- **Mobile responsive** with sticky input bar
- **Animated** fade-in messages, typing indicator

---

## 📜 Disclaimer

NyayaAI is an educational tool and does **not** constitute legal advice. Always consult a qualified lawyer for legal matters. Free legal aid is available at your **District Legal Services Authority (DLSA)**.

---

## 🏆 Built For

Hackathons, college projects, civic tech demos — showcasing how AI can democratize access to justice in India.

**Tech Stack**: React + Vite + Tailwind + Node.js + Express + Claude API
