# Proxxy - Next.js Website

A modern, mobile-friendly Next.js website for Proxxy - Your Executive Multiplier.

## Tech Stack

- **Next.js 16+** - React framework with App Router
- **React 18.2+** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── leaders/           # Leaders page
│   ├── contact/           # Contact page
│   └── blog/              # Blog pages
│       ├── page.tsx       # Blog listing
│       └── [category]/    # Dynamic category routes
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer
│   └── ScrollToTop.tsx    # Scroll to top component
├── lib/                   # Utility functions and data
│   └── blogData.ts       # Blog posts data
└── public/                # Static assets
```

## Features

- ✅ Fully responsive design
- ✅ Mobile-friendly navigation
- ✅ SEO optimized with metadata
- ✅ Dynamic blog routing
- ✅ Modern UI with Tailwind CSS
- ✅ TypeScript for type safety
- ✅ Optimized images with Next.js Image component

## Deployment

This project is ready to deploy on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will automatically detect Next.js and deploy

## Notes

- Blog posts data is currently truncated in `lib/blogData.ts`. Copy the full array from the original `src/react-app/pages/Blog.tsx` file.
- All images are currently using external URLs. Consider optimizing and hosting them locally for better performance.
