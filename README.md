# DSA Priority Roadmap

A comprehensive React-based progressive web application for tracking and managing your Data Structures and Algorithms (DSA) learning progress based on Striver's A2Z sheet.

![React](https://img.shields.io/badge/React-19.2.8-blue)
![Vite](https://img.shields.io/badge/Vite-8.1.5-646CFF)
![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 Features

- **7 Structured Learning Tiers** covering all essential DSA topics
- **150+ Pattern Categories** with organized problem sets
- **Real-time Progress Tracking** with automatic local storage persistence
- **Interactive UI** with expandable cards, checkboxes, and progress visualization
- **Tier-Specific Progress Bars** showing completion percentage for each learning level
- **Pattern-Based Organization** following Striver A2Z methodology
- **Dark Theme** with custom typography and design system

## 🗺️ Learning Tiers

The application organizes DSA content into these priority tiers:

1. **Foundations** - Sorting algorithms, Recursion basics
2. **Core Arrays & Searching** - Highest interview ROI (must-master)
3. **Linked Lists, Stacks/Queues** - Backtracking & Bits
4. **Trees, BST, Heaps** - Greedy algorithms
5. **Graphs** - DFS, BFS, shortest paths
6. **Dynamic Programming** - The biggest and most important chapter
7. **Tries & Advanced Strings** - Trie concepts, string problems

## 🛠️ Tech Stack

- **React 19.2.8** - UI library
- **React DOM 19.2.8** - DOM rendering
- **Vite 8.1.5** - Build tool and dev server
- **lucide-react 1.27.0** - Icon library
- **@vitejs/plugin-react 6.0.4** - Vite plugin for React

## 📦 Installation & Setup

### Prerequisites

- Node.js 18+ and npm or yarn

### Installation

1. Clone this repository:
```bash
git clone <repository-url>
cd dsa-priority-roadmap
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open your browser and access `http://localhost:5173`

## 🚀 Build for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

## 📁 Project Structure

```
dsa-priority-roadmap/
├── src/
│   ├── main.jsx          # Application entry point
│   └── App.jsx           # Main DSA tracker component
├── dist/                 # Build output
├── index.html            # HTML entry page
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
└── README.md            # This file
```

## 💡 Usage

### Daily Practice
- **1-2 problems a day beats a weekend cram.** Start with easy patterns like "Two Pointers" and "Sliding Window"
- Mark algorithms as complete using the checkbox system
- Progress saves automatically to your browser's local storage

### Progress Tracking
- Each tier calculates its own completion percentage
- Overall progress is calculated based on all completed items
- Patterns can be expanded or collapsed to focus on specific areas

### Resetting Progress
- Can be reset at any time by clicking the reset button
- Includes confirmation dialog to prevent accidental resets

## 🎨 Design System

- **Theme**: Dark mode with #10141C background
- **Typography**: Space Grotesk (headings), Manrope (body), JetBrains Mono (code)
- **Colors**: Tier-specific color coding for visual hierarchy
- **Responsive**: Optimized for different screen sizes

## 🤖 Acknowledgments

This application is based on the excellent DSA learning resources from **Striver's A2Z sheet** (takeuforward.org). Striver's methodology for organizing algorithms by patterns and difficulty levels has been carefully implemented here to help maximize interview preparation efficiency.

## 📊 Statistics

- 7 Learning Tiers
- 15+ Pattern Categories
- 300+ Individual Algorithm/Problem Items
- Coverage of widely used interview algorithms

## 🌐 Browser Support

This PWA works in all modern browsers that support:
- ES6+ JavaScript
- Local storage API
- CSS Grid and Flexbox

## 📝 Notes

- Progress is stored locally in your browser's localStorage (key: `striver-a2z-progress-v1`)
- No data is sent to any server - complete privacy
- Can be used offline once loaded
- Bookmarking this app makes it easily accessible

## 🔄 Updating the Content

The application includes detailed subtitles explaining why each tier is important. Tier 2 (Core Arrays & Searching) is highlighted as having the "Highest interview ROI" and should be mastered first.

---

**Start your DSA journey today!** Consistent daily practice is the key to mastering algorithms. 📚✨