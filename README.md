# AI Chatbot — Challenge 1.12

## What I Built
A minimal but fully functional AI chatbot application consisting of a Node.js Express backend and a vanilla JavaScript frontend that maintains full multi-turn conversation context.

## API and Model
- **API Provider:** OpenRouter API (`https://openrouter.ai/api/v1/chat/completions`)
- **Model:** `openai/gpt-4o-mini`
- **Why backend only:** API keys exposed in frontend JavaScript are easily readable by anyone who views the page source or inspects network requests in browser DevTools. Routing requests through an Express backend proxy ensures the secret API key stays secured in environment variables (`process.env.OPENROUTER_API_KEY`) on the server and is never exposed to the client.
- **Fallback provider:** Google Gemini API via Google AI Studio (free tier). Switching to Gemini requires two simple code changes:
  1. Update the base URL / endpoint to `https://generativelanguage.googleapis.com/v1beta/openai/chat/completions` (or Gemini's OpenAI-compatible endpoint).
  2. Update the model name to `gemini-1.5-flash` (or `gemini-2.0-flash`).

## Architecture & Request Flow

```
User (Browser) 
      ↓ (types message)
Frontend (index.html / script.js)
      ↓ POST /chat { messages: [...] }
Backend (Node.js Express Server)
      ↓ reads OPENROUTER_API_KEY from .env
OpenRouter API (openai/gpt-4o-mini)
      ↓ returns AI completion
Backend → Frontend → User Display
```

## Running Locally

1. Navigate to the backend directory:
   ```bash
   cd "Milestone 01/challenge 1.12/backend"
   ```

2. Copy `.env.example` to `.env` and add your OpenRouter API key:
   ```bash
   cp .env.example .env
   ```

3. Install dependencies and start the server:
   ```bash
   npm install
   npm start
   ```

4. Open `frontend/index.html` in your browser (or use VS Code Live Server / local server).

## Live Deployment

- **Frontend URL:** https://ai-chatbot-challenge.netlify.app
- **Backend URL:** https://ai-chatbot-backend.onrender.com

## Submission Checklist
- [x] Backend `/chat` route implemented with OpenRouter API
- [x] Full conversation context (`messages` history array) sent on every turn
- [x] API key kept strictly on backend via `.env` (never in frontend)
- [x] `.env.example` provided with placeholder values; `.env` gitignored
- [x] README answers all 3 required questions with specificity
- [x] Working branch `feature/ai-chatbot` ready for Pull Request

