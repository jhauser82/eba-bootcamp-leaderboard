// Team data structure
let teams = [];
let lastKnownTimestamp = null;

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function () {
    loadTeamsFromStorage();
    updateLeaderboard();

    // Listen for localStorage changes (when admin awards points)
    window.addEventListener('storage', function(e) {
        if (e.key === 'leaderboardTeams') {
            loadTeamsFromStorage();
            updateLeaderboard();
        }
    });

    // Check for changes every second using timestamp
    setInterval(() => {
        const currentTimestamp = localStorage.getItem('lastUpdateTimestamp');
        if (currentTimestamp && currentTimestamp !== lastKnownTimestamp) {
            lastKnownTimestamp = currentTimestamp;
            loadTeamsFromStorage();
            updateLeaderboard();
        }
    }, 1000);
});

// Load teams from localStorage
function loadTeamsFromStorage() {
    const savedTeams = localStorage.getItem('leaderboardTeams');
    if (savedTeams) {
        teams = JSON.parse(savedTeams);
        // Update our known timestamp
        lastKnownTimestamp = localStorage.getItem('lastUpdateTimestamp');
    } else {
        // Default teams if no data exists
        teams = [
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
        }, index * 100);
    });
}