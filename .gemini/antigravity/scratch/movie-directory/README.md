# Movie Directory

A polished, high-performance movie directory website built with Next.js 14 App Router, TypeScript, and Tailwind CSS.

## 🚀 Live Demo
[Vercel Deployment URL] (To be deployed)

## 🛠 Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS, shadcn/ui
- **Language**: TypeScript
- **Data**: Static JSON (Simulated Dataset)
- **Icons**: Lucide React
- **Theming**: next-themes (Dark/Light mode)

## 📊 Dataset
- **Source**: Simulated dataset based on popular movies (TMDB style).
- **Generation**: The dataset was generated using AI assistance to simulate a rich schema including cast, genres, and ratings.
- **Location**: `src/data/movies.json`

## 🎨 Design Inspiration
- **Aesthetic**: "Netflix meets Letterboxd" - Dark mode first, immersive backdrops, clean typography.
- **References**:
  - Letterboxd (Grid layouts, rating stars)
  - Netflix (Hero section, horizontal scrolling lists)

## 🤖 AI Prompts Used
1. *"Generate a TypeScript interface for a Movie object including fields for cast, director, and runtime."*
2. *"Create a responsive MovieCard component using Tailwind CSS that scales on hover and shows rating/year."*
3. *"Implement a `getSimilarMovies` function that finds movies with matching genres from a JSON dataset."*

## 🔮 Future Improvements (With 2 More Days)
1. **Real API Integration**: Connect to TMDB API for live data and search.
2. **User Accounts**: Add authentication (Clerk/NextAuth) to allow users to save "Favorites" or "Watchlist".
3. **Advanced Filtering**: Add multi-select for genres, year range sliders, and runtime filters.
4. **Infinite Scroll**: Implement virtualized infinite scrolling for the main listing page.

## 📦 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```
