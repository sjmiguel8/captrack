# CapTrack - Aircraft Tracking Application

A modern web application for tracking aircraft and jets built with Next.js 14, React 19, and TypeScript.

## Features

- 🛩️ Real-time aircraft tracking
- 🗺️ Interactive map visualization
- 📊 Aircraft statistics dashboard
- 🌙 Dark/Light theme toggle
- 📱 Responsive design
- 🎨 Modern UI with Radix UI components

## Tech Stack

- **Framework:** Next.js 16.0.10
- **Runtime:** React 19.2.0
- **Language:** TypeScript
- **Styling:** TailwindCSS 4.x
- **UI Components:** Radix UI
- **Icons:** Lucide React
- **Charts:** Recharts
- **Package Manager:** pnpm

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd captrack
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Run the development server:
```bash
pnpm dev
# or
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `pnpm dev` - Start the development server
- `pnpm build` - Build the application for production
- `pnpm start` - Start the production server
- `pnpm lint` - Run ESLint

## Project Structure

```
captrack/
├── app/                 # Next.js app directory
│   ├── browse/         # Browse page
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   ├── ui/            # UI components (Radix UI based)
│   ├── jet-list.tsx   # Aircraft list component
│   ├── jet-stats.tsx  # Statistics component
│   ├── jet-tracker.tsx # Main tracker component
│   └── map-container.tsx # Map component
├── hooks/             # Custom React hooks
├── lib/               # Utility functions and data
└── public/            # Static assets
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.# captrack
