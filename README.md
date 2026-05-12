# StopScroll 🛑✋

**StopScroll** is an AI-powered SaaS platform designed to analyze the viral potential of social media content before you hit publish. Using advanced vision models and neural embeddings, it scores your thumbnails and posts on psychological triggers to predict if they will actually stop a user from scrolling.

![StopScroll Hero](https://via.placeholder.com/1200x600/F8F7F4/111827?text=StopScroll+-+Viral+Content+Analyzer)

## 🚀 Features

*   **🧠 Neuro-Score**: Powered by HuggingFace CLIP neural embeddings to simulate raw attention-grabbing power.
*   **🎭 Emotional Valence**: Uses Google's Gemini Vision to decode the dominant emotion your image triggers (e.g., curiosity, awe, urgency).
*   **⚡ Curiosity Gap & Readability**: Evaluates if your content creates a compelling information gap and checks visual hierarchy.
*   **📊 Contrast Potential**: Simulates how your content will perform against real feed noise on platforms like YouTube, Instagram, TikTok, and X.
*   **💳 Credit System**: Built-in monetization architecture with a free tier (5 credits on sign-up) and automatic credit tracking.
*   **🔒 Secure Authentication**: Integrated with Supabase for seamless Google OAuth, Magic Link, and Email/Password sign-ins.
*   **✨ Premium UI/UX**: Minimalist, high-fidelity editorial design built with Tailwind CSS, Framer Motion, and Lenis smooth scrolling.

## 🛠️ Tech Stack

*   **Frontend**: Next.js 16 (App Router), React, Tailwind CSS v4, Framer Motion, Lenis.
*   **Backend**: Next.js Route Handlers.
*   **Database & Auth**: Supabase (PostgreSQL, Row Level Security, SSR Auth).
*   **AI Providers**: Google Gemini API (`gemini-2.0-flash` with fallback logic), HuggingFace Inference API (`clip-vit-base-patch32`).

## 💻 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/StopSroll/stopscroll.git
cd stopscroll
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory based on the `.env.example` template:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# AI Services
GEMINI_API_KEY=your_gemini_api_key
HUGGINGFACE_API_KEY=your_huggingface_api_key
```

### 4. Database Setup

1. Go to your Supabase Dashboard -> SQL Editor -> New Query.
2. Copy the contents of `supabase/schema.sql` and run it.
3. *Optional for testing*: Disable "Confirm Email" in Supabase Auth settings to allow instant account creation.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## 🗺️ Roadmap

*   [x] **v1.0**: Image Analyzer (Thumbnails, Posts, Banners).
*   [x] **v1.1**: SaaS Architecture (Dashboard, Auth, Credit System).
*   [ ] **v2.0**: Reels & Short Video Analyzer powered by Meta's Tribe V2 (Hook analysis, pacing, retention prediction).
*   [ ] **v2.1**: Stripe Integration for Pro & Unlimited tiers.

## 📄 License

This project is licensed under the MIT License.
