# Askless - Testing Guide

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create a `.env.local` file in the root directory:

```bash
GROQ_API_KEY=your_groq_api_key_here
```

Get your Groq API key from: https://console.groq.com/keys

### 3. Start Development Server

```bash
npm run dev
```

Open http://localhost:3000

---

## Manual QA Checklist

### ✅ Test 1: Landing Page (/)

**Steps:**
1. Navigate to http://localhost:3000
2. Verify page displays correctly:
   - [ ] "Askless" title visible
   - [ ] Tagline: "Turn your customer messages into a clean FAQ page."
   - [ ] Three bullet points explaining the tool
   - [ ] Large textarea with placeholder text
   - [ ] "Generate FAQ" button

3. Test empty input validation:
   - [ ] Click "Generate FAQ" with empty textarea
   - [ ] Error message appears: "Please paste some messages first."

4. Test with sample data:
   - Paste sample text (see below)
   - [ ] Button text changes to "Generating FAQ..."
   - [ ] Loading state displays correctly
   - [ ] Button is disabled during generation

**Sample Text:**
```
Customer: How much does shipping cost?
Customer: Do you ship internationally?
Customer: What's your return policy?
Customer: Can I get a refund if I'm not satisfied?
Customer: How long does delivery take?
Customer: Do you accept PayPal?
Customer: What payment methods do you accept?
Customer: Is there a warranty on your products?
Customer: Can I track my order?
```

---

### ✅ Test 2: API Route (/api/generate-faq)

**Expected behavior:**
- [ ] API call completes successfully (check Network tab)
- [ ] Response contains valid FAQDocument JSON with:
  - `title` (string)
  - `description` (optional string)
  - `categories` (array)
  - Each category has: `id`, `name`, `faqs` array
  - Each FAQ has: `id`, `question`, `answer`

**Error handling:**
- [ ] Missing GROQ_API_KEY returns appropriate error
- [ ] Empty text input returns 400 error
- [ ] Malformed JSON is handled gracefully

---

### ✅ Test 3: Editor Page (/editor)

**Steps:**
1. After FAQ generation, page should redirect to /editor
2. Verify editor loads:
   - [ ] "Edit FAQ" title visible
   - [ ] FAQ title input field populated
   - [ ] Description textarea visible
   - [ ] Categories displayed
   - [ ] Questions and answers displayed in cards

3. Test editing:
   - [ ] Edit FAQ title → verify change persists after page refresh
   - [ ] Edit FAQ description → verify persistence
   - [ ] Edit category name → verify persistence
   - [ ] Edit question text → verify persistence
   - [ ] Edit answer text → verify persistence

4. Test adding:
   - [ ] Click "Add category" → new category appears
   - [ ] Click "Add question" in a category → new question card appears
   - [ ] New items have default placeholder text

5. Test deleting:
   - [ ] Click "Delete" on a question → question is removed
   - [ ] Click "Delete category" → category is removed
   - [ ] Changes persist after page refresh

6. Test localStorage:
   - Open browser DevTools > Application > Local Storage
   - [ ] Verify `askless_faq_document` key exists
   - [ ] Verify JSON structure is correct
   - Make an edit
   - [ ] Verify localStorage updates immediately

7. Test navigation:
   - [ ] Click "View public FAQ" button
   - [ ] Page navigates to /view with `?data=...` parameter

---

### ✅ Test 4: View Page (/view)

**Test with URL parameter:**
1. Navigate from editor (via "View public FAQ" button)
2. Verify FAQ displays correctly:
   - [ ] FAQ title displayed as h1
   - [ ] Description displayed (if present)
   - [ ] Categories displayed as sections
   - [ ] Questions displayed with accordion
   - [ ] Click question → answer expands
   - [ ] Click again → answer collapses
   - [ ] All categories and questions visible

**Test with localStorage fallback:**
1. Navigate directly to http://localhost:3000/view (without `?data=` parameter)
2. [ ] FAQ loads from localStorage
3. [ ] All content displays correctly

**Test error states:**
1. Navigate to /view with invalid data parameter: `/view?data=invalid`
2. [ ] Error message: "Invalid FAQ data in the URL."
3. [ ] "Back to home" button appears
4. [ ] Button navigates to /

5. Clear localStorage and navigate to /view without data parameter
6. [ ] Error message: "No FAQ data found."
7. [ ] "Back to home" button appears

---

### ✅ Test 5: Mobile Responsiveness

**Test on mobile viewport (375px width):**
- [ ] Landing page: textarea full width, no horizontal scroll
- [ ] Editor page: all inputs stack vertically, no cramping
- [ ] View page: categories and questions readable, no overflow
- [ ] Buttons: full width on mobile, properly sized
- [ ] Text: readable sizes on all screens

**Test on tablet viewport (768px width):**
- [ ] Layout adjusts appropriately
- [ ] Action buttons side-by-side where appropriate
- [ ] No layout breaks

---

### ✅ Test 6: Accessibility

**Keyboard navigation:**
- [ ] Tab through all interactive elements
- [ ] All buttons focusable
- [ ] All inputs focusable
- [ ] Focus states clearly visible
- [ ] Can trigger buttons with Enter/Space

**Screen reader:**
- [ ] All inputs have labels (visible or sr-only)
- [ ] Buttons have descriptive text
- [ ] ARIA attributes present where needed

---

### ✅ Test 7: TypeScript & Build

**Compile check:**
```bash
npm run build
```

- [ ] Build completes with no errors
- [ ] No TypeScript errors
- [ ] No missing imports
- [ ] No undefined variables

---

### ✅ Test 8: Data Flow & Persistence

**Complete flow:**
1. Start fresh (clear localStorage)
2. Generate FAQ on landing page
3. [ ] FAQ saved to localStorage
4. Navigate to editor
5. [ ] FAQ loaded from localStorage
6. Make edits
7. [ ] Edits saved to localStorage immediately
8. Refresh page
9. [ ] Edits persist
10. Click "View public FAQ"
11. [ ] URL contains encoded FAQ data
12. Copy URL and paste in new tab
13. [ ] FAQ displays correctly from URL

---

### ✅ Test 9: Error Scenarios

**Network errors:**
- Disconnect internet
- [ ] API call fails gracefully with user-friendly message

**Invalid API key:**
- Use invalid GROQ_API_KEY
- [ ] Error message displayed (not API key exposed)

**Large input:**
- Paste very large text (10,000+ words)
- [ ] API handles gracefully or shows appropriate message

**Empty categories:**
- Delete all questions from a category
- [ ] "No questions in this category" message displays

**Empty FAQ:**
- Delete all categories
- [ ] "No categories yet" message displays
- [ ] Can add new category

---

## Known Limitations (MVP)

- ✅ No user authentication
- ✅ No database (localStorage only)
- ✅ No file uploads
- ✅ No multi-language support
- ✅ No analytics

---

## Performance Checks

- [ ] Page load: < 2s on fast connection
- [ ] FAQ generation: < 10s (depends on Groq API)
- [ ] Edit operations: instant (client-side)
- [ ] Page transitions: smooth, no flash

---

## Browser Compatibility

Test on:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

---

## Deployment Readiness

- [ ] All tests pass
- [ ] No console errors
- [ ] No linting errors
- [ ] Build completes successfully
- [ ] Environment variables documented
- [ ] README.md complete
- [ ] .gitignore configured correctly

