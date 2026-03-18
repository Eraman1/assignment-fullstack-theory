# Full Stack Developer — Theory Assignment

A beautiful Next.js + TypeScript + Tailwind CSS web app displaying all 7 sections and 18 questions of the Full Stack Developer theory assignment.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠 Tech Stack

- **Next.js 15** — App Router
- **TypeScript** — Full type safety
- **Tailwind CSS v4** — Utility-first styling
- **React 19** — Latest features

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles + Tailwind
├── components/
│   ├── Sidebar.tsx        # Section navigation
│   ├── SectionPanel.tsx   # Section content wrapper
│   ├── QuestionCard.tsx   # Accordion question card
│   └── ContentRenderer.tsx # Renders blocks (para, bullet, table, tip...)
├── data/
│   └── assignmentData.ts  # All 7 sections, 18 questions
└── types/
    └── index.ts           # TypeScript interfaces
```

## ✨ Features

- **Sidebar navigation** — Jump between any of the 7 sections
- **Accordion questions** — Click to expand/collapse each answer
- **Color-coded sections** — Each section has its own color theme
- **Responsive design** — Works on mobile, tablet, and desktop
- **Dark mode** — Sleek dark UI with subtle gradients
- **Mobile menu** — Hamburger nav for small screens
- **Tip boxes** — Highlighted analogy/tip callouts
- **Data tables** — Formatted comparison tables

## 📚 Sections Covered

1.  Website Development Process
2.  Frontend (React)
3.  Backend (Node.js)
4.  Deployment
5.  Maintenance
6.  Security
7.  Real-World Scenarios
