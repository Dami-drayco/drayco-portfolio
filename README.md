# Drayco Portfolio

A personal portfolio web application built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** [React](https://react.dev/) 19 + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) v4 (`@tailwindcss/vite`)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Linting:** [Oxlint](https://oxc.rs/)

## Project Structure

```text
src/
├── assets/         # Static assets (images, SVGs)
├── components/     # Page sections and UI components
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── App.tsx         # Root application component
├── App.css
├── index.css
└── main.tsx        # Application entry point
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

### Installation

```bash
npm install
```

### Development

Start the Vite development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check with `tsc -b` and build for production |
| `npm run lint` | Run Oxlint across the project |
| `npm run preview` | Preview the production build locally |
