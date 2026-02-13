# HandbookForge

**Build Your Company Handbook in Minutes** — AI-powered employee handbook builder for HR teams.

A standalone web app that lets HR teams create professional, customized employee handbooks. Users answer questions about their company, choose sections, set tone of voice, and download a bespoke handbook for a one-time payment of $39.

## Features

- **AI-Powered Generation** — Uses OpenAI GPT-4o to generate tailored handbook content
- **14 Customizable Sections** — From welcome letters to offboarding procedures
- **5 Tone Options** — Professional, Friendly, Casual, Bold, or Warm
- **3 Export Formats** — PDF, Notion (Markdown), or Google Docs (HTML)
- **Template Fallback** — Works without OpenAI key using built-in professional templates
- **Mock Payment Flow** — Stripe-like checkout (ready to wire up real Stripe)
- **Beautiful UI** — Premium design inspired by Linear.app and Stripe

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Add your OpenAI API key (optional — templates work without it)
# Edit .env and set OPENAI_API_KEY=sk-your-key

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

## Project Structure

```
handbook-builder/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── layout.tsx            # Root layout
│   │   ├── globals.css           # Global styles + Tailwind
│   │   ├── builder/page.tsx      # Multi-step wizard
│   │   ├── checkout/page.tsx     # Mock payment page
│   │   ├── success/page.tsx      # Download page
│   │   └── api/generate/route.ts # Handbook generation API
│   ├── components/ui/
│   │   ├── progress-steps.tsx    # Wizard step indicator
│   │   ├── section-card.tsx      # Toggleable section card
│   │   ├── tone-picker.tsx       # Tone of voice selector
│   │   └── export-picker.tsx     # Export format selector
│   ├── lib/
│   │   ├── openai.ts             # OpenAI integration
│   │   ├── templates.ts          # Fallback handbook templates
│   │   ├── export-pdf.ts         # PDF generation (jsPDF)
│   │   ├── export-notion.ts      # Notion/Markdown export
│   │   ├── export-gdocs.ts       # Google Docs/HTML export
│   │   └── utils.ts              # Utility functions
│   ├── store/
│   │   └── handbook-store.ts     # Zustand state management
│   └── types/
│       └── index.ts              # TypeScript types
├── .env.example
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## User Flow

1. **Landing Page** → User sees value prop, pricing, features
2. **Builder Wizard** → 7-step form collecting company info
3. **Checkout** → Mock Stripe payment ($39)
4. **Success** → Download handbook in chosen format

## Wizard Steps

| Step | What's Collected |
|------|-----------------|
| Company Basics | Name, industry, size, location |
| Culture & Values | Mission, vision, values, tone |
| Choose Sections | Toggle 14 handbook sections |
| Employment | Work model, schedule, policies |
| Benefits & Perks | Insurance, PTO, perks |
| Custom Content | Proprietary policies, legal |
| Preview & Generate | Review config, trigger AI |

## Wiring Up Real Stripe

The checkout page (`src/app/checkout/page.tsx`) uses a mock payment flow. To add real Stripe:

1. Install Stripe: `npm install stripe @stripe/stripe-js`
2. Create an API route at `src/app/api/checkout/route.ts`
3. Use Stripe Checkout Session to handle payment
4. Update the checkout page to redirect to Stripe Checkout
5. Add a webhook handler for `checkout.session.completed`
6. Set your keys in `.env`:
   ```
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
   STRIPE_SECRET_KEY=sk_live_...
   ```

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Set environment variables in Vercel dashboard:
- `OPENAI_API_KEY` — Your OpenAI API key
- `NEXT_PUBLIC_APP_URL` — Your deployed URL

### Other Platforms

Works on any platform that supports Next.js:
- Railway
- Render
- AWS Amplify
- Self-hosted with `npm run build && npm start`

## Tech Stack

- **Next.js 14** — React framework with App Router
- **Tailwind CSS** — Utility-first styling
- **Zustand** — Lightweight state management
- **OpenAI GPT-4o** — AI content generation
- **jsPDF** — Client-side PDF generation
- **Framer Motion** — Animations
- **Lucide React** — Icons
- **TypeScript** — Type safety

## License

Proprietary — All rights reserved.
