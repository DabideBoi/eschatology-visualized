# Eschatology Visualization

An interactive React application for visualizing and comparing different Christian eschatological views, including rapture timing positions, millennial perspectives, and prophetic interpretation approaches.

## Features

- **Rapture Views Comparison**: Interactive timelines comparing Pre-Tribulation, Mid-Tribulation, Pre-Wrath, and Post-Tribulation rapture positions
- **Millennial Views**: Visual comparison of Dispensational Premillennialism, Historic Premillennialism, Amillennialism, and Postmillennialism
- **Prophetic Interpretation**: Explore Futurist, Historicist, Preterist, and Idealist approaches to biblical prophecy
- **Interactive Timelines**: SVG-based animated timelines with key events and markers
- **Keyboard Navigation**: Navigate between views using arrow keys
- **Auto-Cycling**: Automatic view cycling with pause on hover
- **Responsive Design**: Mobile-friendly layout with Tailwind CSS
- **Dark Theme**: Elegant dark theme optimized for readability

## Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: CSS transitions and SVG animations
- **Deployment**: [Vercel](https://vercel.com/)

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/eschatology-visualization.git
   cd eschatology-visualization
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

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript type checking |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── rapture/           # Rapture views page
│   ├── millennium/        # Millennial views page
│   └── prophecy/          # Prophetic interpretation page
├── components/
│   ├── diagrams/          # SVG timeline components
│   ├── icons/             # Custom icon components
│   ├── layout/            # Header and Footer
│   ├── ui/                # Reusable UI components
│   └── views/             # View card components
├── data/                  # View definitions and content
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
└── types/                 # TypeScript type definitions
```

## Deployment

### Deploy to Vercel

The easiest way to deploy this application is through Vercel:

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Import your project to Vercel:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Select your repository
   - Vercel will automatically detect Next.js and configure the build settings

3. Click "Deploy"

Alternatively, deploy using the Vercel CLI:

```bash
npm i -g vercel
vercel
```

### Environment Variables

This application does not require any environment variables for basic functionality.

## Configuration

### Vercel Configuration

The `vercel.json` file includes:
- Framework preset for Next.js
- Security headers (X-Content-Type-Options, X-Frame-Options, X-XSS-Protection)
- Optimized region deployment (Singapore)

### Next.js Configuration

The `next.config.js` includes:
- React Strict Mode enabled
- Image optimization with AVIF and WebP formats

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and not licensed for public distribution.

## Acknowledgments

- Timeline designs inspired by various eschatological teaching materials
- Built with modern React best practices and accessibility in mind
