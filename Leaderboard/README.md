# EBA Bootcamp Leaderboard

A Web3-styled leaderboard system for tracking team scores during bootcamp competitions.

## Files Overview

- **`dashboard.html`** - Public leaderboard display (read-only)
- **`admin.html`** - Admin panel for managing teams and scores
- **`index.html`** - Main leaderboard with admin link

## Making the Dashboard Available Online

### Option 1: GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files to the repository
3. Go to Settings > Pages
4. Select "Deploy from a branch" and choose "main"
5. Your dashboard will be available at: `https://yourusername.github.io/repository-name/dashboard.html`

### Option 2: Netlify (Free)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the entire Leaderboard folder
3. Your dashboard will be available at a generated URL like: `https://random-name.netlify.app/dashboard.html`

### Option 3: Vercel (Free)
1. Go to [vercel.com](https://vercel.com)
2. Import your project from GitHub or upload files
3. Your dashboard will be available at: `https://your-project.vercel.app/dashboard.html`

### Option 4: Local Network Sharing
1. Run a local server: `python -m http.server 8000` (Python 3) or `python -m SimpleHTTPServer 8000` (Python 2)
2. Find your local IP address (e.g., 192.168.1.100)
3. Share the URL: `http://192.168.1.100:8000/dashboard.html`

## Usage

### For Public Display
- Use `dashboard.html` - clean, read-only leaderboard
- Auto-refreshes every 30 seconds
- Perfect for projecting during events

### For Administration
- Use `admin.html` - full control panel
- Award points to teams
- Edit team names and scores
- Export/import data
- Reset scores

## Features

- ✅ Web3-styled design with neon blue theme
- ✅ Real-time updates via localStorage
- ✅ Trophy icons for top 3 teams
- ✅ Responsive design
- ✅ Auto-refresh functionality
- ✅ Data persistence
- ✅ Export/import capabilities

## Header Image

Place your header image as `eba-header.png` in the same directory. The image will be automatically displayed at the top of the dashboard.