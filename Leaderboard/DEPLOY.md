# Deploy EBA Bootcamp Leaderboard Online

## Quick Deploy Options

### Option 1: Railway (Recommended - Free with Backend)
1. Go to [railway.app](https://railway.app)
2. Connect your GitHub account
3. Create a new project from GitHub repo
4. Railway will auto-detect Node.js and deploy
5. Your URLs will be:
   - Dashboard: `https://your-app.railway.app/dashboard-online.html`
   - Admin: `https://your-app.railway.app/admin-online.html`

### Option 2: Render (Free)
1. Go to [render.com](https://render.com)
2. Create new Web Service from GitHub
3. Use these settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Your URLs will be:
   - Dashboard: `https://your-app.onrender.com/dashboard-online.html`
   - Admin: `https://your-app.onrender.com/admin-online.html`

### Option 3: Heroku
1. Install Heroku CLI
2. Run these commands:
```bash
cd Leaderboard
git init
git add .
git commit -m "Initial commit"
heroku create your-app-name
git push heroku main
```

## Local Testing with Backend

1. Install Node.js dependencies:
```bash
cd Leaderboard
npm install
```

2. Start the server:
```bash
npm start
```

3. Open in browser:
   - Dashboard: http://localhost:3000/dashboard-online.html
   - Admin: http://localhost:3000/admin-online.html

## Files for Online Version

- `dashboard-online.html` - Public dashboard (use this URL for participants)
- `admin-online.html` - Admin panel (keep this URL private)
- `dashboard-online.js` - Dashboard with API calls
- `admin-online.js` - Admin with API calls
- `server.js` - Backend server
- `package.json` - Dependencies

## Security Note

The admin panel has no authentication in this version. For production use:
1. Keep the admin URL private
2. Consider adding password protection
3. Use HTTPS in production

## Real-time Updates

✅ Dashboard updates every 2 seconds
✅ Changes sync across all devices
✅ Works with multiple users viewing simultaneously
✅ Data persists on server restart