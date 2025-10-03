// Team data structure
let teams = [];
let lastKnownUpdate = null;

// API base URL - change this to your deployed server URL
const API_BASE = window.location.origin;

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function () {
    loadTeamsFromAPI();
    
    // Check for updates every 2 seconds
    setInterval(() => {
        loadTeamsFromAPI();
    }, 2000);
});

// Load teams from API
async function loadTeamsFromAPI() {
    try {
        const response = await fetch(`${API_BASE}/api/teams`);
        const data = await response.json();
        
        // Only update if data has changed
        if (data.lastUpdated !== lastKnownUpdate) {
            lastKnownUpdate = data.lastUpdated;
            teams = data.teams || [];
            updateLeaderboard();
        }
    } catch (error) {
        console.error('Failed to load teams:', error);
        // Fallback to localStorage for local testing
        loadTeamsFromStorage();
    }
}

// Fallback: Load teams from localStorage (for local testing)
function loadTeamsFromStorage() {
    const savedTeams = localStorage.getItem('leaderboardTeams');
    if (savedTeams) {
        teams = JSON.parse(savedTeams);
        updateLeaderboard();
    }
}

// Update the leaderboard display
function updateLeaderboard() {
    const leaderboardList = document.getElementById('leaderboardList');
    const sortedTeams = [...teams].sort((a, b) => b.score - a.score);
    
    leaderboardList.innerHTML = '';
    
    if (sortedTeams.length === 0) {
        leaderboardList.innerHTML = '<div class="no-data">No team data available</div>';
        return;
    }
    
    sortedTeams.forEach((team, index) => {
        const rank = index + 1;
        const teamItem = document.createElement('div');
        teamItem.className = `team-item rank-${rank <= 3 ? rank : 'other'}`;
        
        // Add trophy icons for top 3
        let trophy = '';
        if (rank === 1) trophy = '🏆';
        else if (rank === 2) trophy = '🥈';
        else if (rank === 3) trophy = '🥉';
        
        teamItem.innerHTML = `
            <div class="team-rank">${trophy} #${rank}</div>
            <div class="team-name">${team.name}</div>
            <div class="team-score">${team.score}</div>
        `;
        
        leaderboardList.appendChild(teamItem);
        
        // Add entrance animation
        setTimeout(() => {
            teamItem.style.opacity = '1';
            teamItem.style.transform = 'translateX(0)';
        }, index * 50);
    });
}