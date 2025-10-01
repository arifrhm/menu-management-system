# Hiera Form Craft

A menu management application built with Next.js 14, React, TypeScript, and Tailwind CSS.

## Features

- Modern menu management interface
- Tree view for hierarchical menu structures
- Responsive design with mobile support
- Built with shadcn/ui components
- TypeScript for type safety

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: React Query (TanStack Query)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/arifrhm/hiera-form-craft.git
cd hiera-form-craft
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
hiera-form-craft/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── not-found.tsx      # 404 page
│   └── globals.css        # Global styles
├── src/
│   ├── components/        # React components
│   ├── hooks/            # Custom React hooks
│   ├── data/             # Static data
│   ├── lib/              # Utility functions
│   └── types/            # TypeScript type definitions
└── public/               # Static assets
```

## License

MIT
