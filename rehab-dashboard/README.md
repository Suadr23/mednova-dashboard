# MedNova Rehab Dashboard - Fixed Setup

## Quick Start (Hot Reload Works)

1. **Install dependencies**:
```
npm install
```

2. **Start dev server** (Hot Module Replacement - changes auto-update):
```
npm run dev
```

3. **Open** http://localhost:5173

## File Structure
```
rehab-dashboard/
├── package.json (fixed)
├── src/
│   ├── main.jsx (entry point)
│   └── App.jsx (dashboard - edit here)
├── tailwind.config.js
├── src/index.css
└── index.html
```

## Key Fixes
- ✅ package.json with `dev: vite` script
- ✅ src/App.jsx - self-contained, no crashes, RTL Arabic, patient **أحمد**
- ✅ Recharts trends (pain ↓, grip ↑)
- ✅ Vitals (78bpm heart, 16 breathing)
- ✅ Emerald header, rounded-3xl cards
- ✅ Live reload on App.jsx changes (patient name etc.)

**Edit `src/App.jsx` → Save → Auto-updates in browser**
