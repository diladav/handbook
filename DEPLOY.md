# How to Deploy HandbookForge (No Coding Required)

## The Easiest Way: Vercel (Free to start)

Vercel is the company that makes Next.js (the framework this app uses).
They have a generous free tier and deployment takes about 5 minutes.

### Step-by-step:

1. **Create a GitHub account** (if you don't have one)
   → Go to github.com and sign up

2. **Upload the code to GitHub**
   → Go to github.com/new
   → Name it "handbook-builder"
   → Click "Create repository"
   → Drag and drop the `handbook-builder` folder into the upload area
   → Click "Commit changes"

3. **Create a Vercel account**
   → Go to vercel.com
   → Sign up with your GitHub account (one click)

4. **Deploy**
   → On Vercel dashboard, click "Add New → Project"
   → Select your "handbook-builder" repository
   → Click "Deploy"
   → Wait ~2 minutes — done! You'll get a live URL like `handbook-builder.vercel.app`

5. **Add your OpenAI key** (optional — the app works without it using built-in templates)
   → In Vercel dashboard, go to your project → Settings → Environment Variables
   → Add: Key = `OPENAI_API_KEY`, Value = your OpenAI API key
   → Redeploy (click the three dots on latest deployment → "Redeploy")

6. **Custom domain** (optional)
   → In Vercel: Settings → Domains → Add your domain
   → Update your DNS settings as instructed

### What does it cost?

- **Vercel hosting**: Free for hobby projects. $20/month for pro if you need more.
- **OpenAI API**: ~$0.01-0.05 per handbook generated (very cheap). You only pay when a customer generates a handbook.
- **Stripe** (when you wire it up): 2.9% + $0.30 per transaction.

So for each $39 sale: ~$1.13 goes to Stripe, ~$0.05 to OpenAI, and you keep ~$37.82.

---

## When You're Ready for Real Payments

Right now the checkout is a mock (looks like Stripe but doesn't charge).
To accept real money, you'll need a developer to:

1. Create a Stripe account at stripe.com
2. Install the Stripe library
3. Replace the mock checkout with real Stripe Checkout
4. Set up a webhook to confirm payments

This is a ~2 hour job for any developer familiar with Next.js and Stripe.
The README.md file has technical details for them.

---

## Alternative: Have a Developer Run It For You

If you'd rather not touch Vercel yourself, just send a developer:

1. This zip file
2. Tell them: "Deploy this Next.js app to Vercel, add Stripe checkout, and set up the OpenAI key"
3. That's it — they'll know what to do
