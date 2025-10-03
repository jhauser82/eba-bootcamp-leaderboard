const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Data file path
const dataFile = path.join(__dirname, 'teams-data.json');

// Initialize default data if file doesn't exist
const defaultTeams = [
    { id: 1, name: 'Team Alpha', score: 0 },
    { id: 2, name: 'Team Beta', score: 0 },
    { id: 3, name: 'Team Gamma', score: 0 },
    { id: 4, name: 'Team Delta', score: 0 },
    { id: 5, name: 'Team Epsilon', score: 0 },
    { id: 6, name: 'Team Zeta', score: 0 },
    { id: 7, name: 'Team Eta', score: 0 },
    { id: 8, name: 'Team Theta', score: 0 },
    { id: 9, name: 'Team Iota', score: 0 },
    { id: 10, name: 'Team Kappa', score: 0 }
];

if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify({
        teams: defaultTeams,
        lastUpdated: new Date().toISOString()
    }, null, 2));
}

// Get teams data
app.get('/api/teams', (req, res) => {
    try {
        const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read teams data' });
    }
});

// Update teams data
app.post('/api/teams', (req, res) => {
    try {
        const { teams } = req.body;
        const data = {
            teams,
            lastUpdated: new Date().toISOString()
        };
        fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
        res.json({ success: true, data });
    } catch (error) {
        res.status(500).json({ error: 'Failed to save teams data' });
    }
});

// Reset all scores
app.post('/api/reset', (req, res) => {
    try {
        const data = {
            teams: defaultTeams,
            lastUpdated: new Date().toISOString()
        };
        fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
        res.json({ success: true, data });
    } catch (error) {
        res.status(500).json({ error: 'Failed to reset teams data' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 EBA Bootcamp Leaderboard Server running on port ${PORT}`);
    console.log(`📱 Dashboard: http://localhost:${PORT}/dashboard.html`);
    console.log(`⚙️  Admin: http://localhost:${PORT}/admin.html`);
});