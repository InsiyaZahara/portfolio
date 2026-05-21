# Insiya Zahara — Personal Portfolio

A dark, modern 3-page personal portfolio built with **Next.js 16 + TypeScript + Tailwind CSS**.

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS Variables
- **Fonts**: Syne + Space Mono (Google Fonts)
- **Deployment**: Vercel (recommended)

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, Skills, Experience, Education, Certifications |
| Projects | `/projects` | All 3 featured projects with live links |
| Contact | `/contact` | Contact links, availability status, social profiles |

## 🛠️ Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🌐 Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select your GitHub repo
4. Click **Deploy** — that's it!

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx       # Root layout (Navbar + Footer)
│   ├── page.tsx         # Home page
│   ├── globals.css      # Global styles + animations
│   ├── projects/
│   │   └── page.tsx     # Projects page
│   └── contact/
│       └── page.tsx     # Contact page
├── components/
│   ├── Navbar.tsx       # Responsive navbar
│   └── Footer.tsx       # Footer
├── lib/
│   └── data.ts          # All personal data (edit this!)
└── tailwind.config.ts
```

## ✏️ Customization

All personal data is in `lib/data.ts` — edit that file to update your name, projects, skills, etc.

---

Built by Insiya Zahara · [insiyazahra07@gmail.com](mailto:insiyazahra07@gmail.com)
