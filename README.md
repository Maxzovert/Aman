# SociisGroup - React + Vite

A modern React application built with Vite for SociisGroup's leadership, hospitality & culture platform.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── WhatWeAre.jsx
│   │   ├── Offerings.jsx
│   │   ├── SociisHouse.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Features

- **React Components**: Modular component structure
- **Vite**: Fast development and build tooling
- **Responsive Design**: Mobile-first approach
- **Enhanced Hero Section**: 
  - Professional background video (business/leadership themed)
  - Animated title with gradient effects
  - Statistics display
  - Interactive video controls with SVG icons
  - Scroll indicator
  - Loading state for video
- **Smooth Navigation**: 
  - Smooth scroll behavior
  - Animated header on scroll
  - Enhanced mobile menu with animations
- **Modern UI Enhancements**:
  - Fade-in animations
  - Hover effects
  - Gradient overlays
  - Professional typography

## Video Background

The hero section uses a professional business/leadership video from Pexels. To use your own video:

1. Replace the video source URLs in `src/components/Hero.jsx`
2. Recommended video specs:
   - Format: MP4 (H.264 codec)
   - Resolution: 1920x1080 or higher
   - Duration: 10-30 seconds (will loop)
   - File size: Optimized for web (< 10MB recommended)

Example:
```jsx
<source src="/videos/your-video.mp4" type="video/mp4" />
```

## Development

The project uses:
- React 18
- Vite 5
- Modern ES6+ JavaScript

All styling has been preserved and enhanced from the original HTML/CSS version and is located in `src/index.css`.

