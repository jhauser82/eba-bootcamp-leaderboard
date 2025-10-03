# EBA Bootcamp Leaderboard - Railway Deployment

## Step-by-Step Railway Deployment

### 1. Create GitHub Repository
```bash
cd Leaderboard
git init
git add .
git commit -m "Initial commit: EBA Bootcamp Leaderboard"
```

Then create a new repository on GitHub and push:
```bash
git remote add origin https://github.com/yourusername/eba-bootcamp-leaderboard.git
git branch -M main
git push -u origin main
```

### 2. Deploy to Railway

1. **Go to [railway.app](https://railway.app)**
2. **Sign up/Login** with your GitHub account
3. **Click "New Project"**
4. **Select "Deploy from GitHub repo"**
5. **Choose your repository** (eba-bootcamp-leaderboard)
6. **Railway will automatically:**
   - Detect it's a Node.js project
   - Run `npm install`
   - Start with `npm start`
   - Assign a public URL

### 3. Get Your URLs

After deployment (2-3 minutes), you'll get a URL like:
`https://eba-bootcamp-leaderboard-production-xxxx.up.railway.app`

Your final URLs will be:
- **Dashboard (Public)**: `https://your-app.railway.app/dashboard-online.html`
- **Admin (Private)**: `https://your-app.railway.app/admin-online.html`

### 4. Test Your Deployment

1. Open the admin URL and add some points
2. Open the dashboard URL in another browser/device
3. Verify updates appear within 2 seconds

## Important Notes

✅ **Free Tier**: Railway gives you $5/month credit (plenty for this app)
✅ **Auto-Deploy**: Pushes to GitHub automatically redeploy
✅ **Persistent Data**: Team data survives restarts
✅ **Real-time**: All dashboards sync within 2 seconds

## Share These URLs

- **For Participants**: Share only the dashboard URL
- **For Admins**: Keep the admin URL private
- **Mobile Friendly**: Works great on phones/tablets

## Troubleshooting

If deployment fails:
1. Check the Railway logs in the dashboard
2. Ensure all files are committed to GitHub
3. Verify package.json has correct dependencies