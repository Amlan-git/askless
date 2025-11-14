# Askless - Quick Setup Guide

## Prerequisites

✅ Node.js 18+ installed  
✅ npm or yarn package manager  
✅ Groq API key (free at https://console.groq.com)

---

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install:
- `next` (14.2.0) - Framework
- `react` & `react-dom` (18.3.1) - UI library
- `groq-sdk` (0.7.0) - AI provider
- `tailwindcss` (3.4.4) - Styling
- TypeScript and related types

### 2. Set Up Environment Variables

Create a `.env.local` file in the project root:

```bash
# .env.local
GROQ_API_KEY=gsk_...your_key_here
```

**Getting your Groq API key:**
1. Go to https://console.groq.com/keys
2. Sign up or log in
3. Create a new API key
4. Copy and paste it into `.env.local`

### 3. Run Development Server

```bash
npm run dev
```

The app will be available at: http://localhost:3000

---

## Verification Checklist

After running `npm run dev`, verify:

- [ ] No TypeScript errors in terminal
- [ ] Server starts on port 3000
- [ ] http://localhost:3000 loads successfully
- [ ] Console shows no errors
- [ ] Page displays "Askless" title

---

## Quick Test

1. Open http://localhost:3000
2. Paste this sample text into the textarea:

```
Customer: How much does shipping cost?
Customer: Do you ship internationally?
Customer: What's your return policy?
Customer: How long does delivery take?
Customer: What payment methods do you accept?
```

3. Click "Generate FAQ"
4. Wait for AI processing (5-10 seconds)
5. Editor should open with generated FAQ
6. Edit some questions/answers
7. Click "View public FAQ"
8. Verify FAQ displays correctly

---

## Troubleshooting

### Error: "GROQ_API_KEY environment variable is not set"

**Solution:** 
- Verify `.env.local` file exists in project root
- Check that the key starts with `GROQ_API_KEY=`
- Restart the dev server after creating `.env.local`

### Error: Module not found

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 already in use

**Solution:**
```bash
# Run on different port
PORT=3001 npm run dev
```

### Build errors

**Solution:**
```bash
# Check TypeScript
npx tsc --noEmit

# Check for linting issues
npm run lint
```

---

## Project Structure

```
askless/
├── app/
│   ├── api/generate-faq/route.ts  # AI endpoint
│   ├── editor/page.tsx            # Editor page
│   ├── view/page.tsx              # Public view
│   ├── page.tsx                   # Landing page
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Global styles
├── components/
│   ├── faq/
│   │   ├── CategoryEditor.tsx     # Category editor
│   │   ├── FAQEditor.tsx          # Main editor
│   │   ├── FAQView.tsx            # Read-only view
│   │   └── QuestionCard.tsx       # Question/answer card
│   └── layout/
│       ├── PageContainer.tsx      # Page wrapper
│       └── Section.tsx            # Section wrapper
├── lib/
│   ├── ai.ts                      # Groq integration
│   ├── faq.ts                     # Types & utilities
│   └── storage.ts                 # localStorage helpers
├── .env.local                     # Environment vars (create this)
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── tailwind.config.js             # Tailwind config
└── next.config.js                 # Next.js config
```

---

## Next Steps

1. ✅ Complete setup above
2. 📖 Read TESTING.md for comprehensive testing guide
3. 🚀 Deploy to Vercel (see DEPLOYMENT.md - coming soon)
4. 🎨 Customize branding and colors

---

## Support

- Check TESTING.md for detailed testing scenarios
- Review README.md for project overview
- Open an issue for bugs or questions

