# Askless
LIVE: https://askless.vercel.app/

Askless is an AI-powered tool that converts messy customer messages into a clean, structured FAQ document.

## Features

- 🤖 AI-powered FAQ generation using Groq
- ✏️ Edit questions, answers, and categories
- 📱 Mobile-friendly interface
- 🔗 Shareable public FAQ pages
- 💾 Local storage persistence (no database required)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Groq API key (get one at https://console.groq.com/keys)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

4. Add your Groq API key to `.env.local`:

```
GROQ_API_KEY=your_groq_api_key_here
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Generate FAQ**: Paste customer messages into the textarea on the home page
2. **Edit**: Modify questions, answers, and categories in the editor
3. **Share**: Click "View public FAQ" to get a shareable link

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Groq SDK (llama-3.1-70b-versatile)

## Project Structure

```
askless/
├── app/
│   ├── api/generate-faq/    # API route for FAQ generation
│   ├── editor/               # FAQ editor page
│   ├── view/                 # Public FAQ view page
│   └── page.tsx              # Landing page
├── components/
│   ├── faq/                  # FAQ-related components
│   └── layout/               # Layout components
└── lib/
    ├── ai.ts                 # AI integration (Groq)
    ├── faq.ts                # FAQ types and utilities
    └── storage.ts            # localStorage helpers
```


