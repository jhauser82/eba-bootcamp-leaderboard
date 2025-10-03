// Team data structure
let teams = [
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

// Initialize the app
document.addEventListener('DOMContentLoaded', function () {
    loadTeamsFromStorage();
    populateTeamSelect();
    updateLeaderboard();
    updateTeamManagement();
});

// Load teams from localStorage if available
function loadTeamsFromStorage() {
    const savedTeams = localStorage.getItem('leaderboardTeams');
    if (savedTeams) {
        teams = JSON.parse(savedTeams);
    }
}

// Save teams to localStorage
function saveTeamsToStorage() {
    localStorage.setItem('leaderboardTeams', JSON.stringify(teams));
    localStorage.setItem('lastUpdated', new Date().toLocaleString());
    localStorage.setItem('lastUpdateTimestamp', Date.now().toString());
}

// Populate the team selection dropdown
function populateTeamSelect() {
    const select = document.getElementById('teamSelect');
    select.innerHTML = '<option value="">Select Team</option>';
    
    teams.forEach(team => {
        const option = document.createElement('option');
        option.value = team.id;
        option.textContent = team.name;
        select.appendChild(option);
    });
}

// Award points to a team
function awardPoints() {
    const teamSelect = document.getElementById('teamSelect');
    const pointsInput = document.getElementById('pointsInput');
    
    const teamId = parseInt(teamSelect.value);
    const points = parseInt(pointsInput.value);
    
    if (!teamId || !points || points <= 0) {
        showNotification('Please select a team and enter valid points', 'error');
        return;
    }
    
    const team = teams.find(t => t.id === teamId);
    if (team) {
        team.score += points;
        saveTeamsToStorage();
        updateLeaderboard();
        updateTeamManagement();
        
        teamSelect.value = '';
        pointsInput.value = '';
        
        showNotification(`Awarded ${points} points to ${team.name}!`, 'success');
    }
}

// Update team management interface
function updateTeamManagement() {
    const managementList = document.getElementById('teamManagementList');
    managementList.innerHTML = '';
    
    teams.forEach(team => {
        const teamItem = document.createElement('div');
        teamItem.className = 'team-management-item';
        
        teamItem.innerHTML = `
            <div class="team-info">
                <input type="text" value="${team.name}" onchange="updateTeamName(${team.id}, this.value)" class="team-name-input">
                <input type="number" value="${team.score}" onchange="updateTeamScore(${team.id}, this.value)" class="team-score-input" min="0">
            </div>
            <div class="team-actions">
                <button onclick="addPoints(${team.id}, 1)" class="quick-btn">+1</button>
                <button onclick="addPoints(${team.id}, 5)" class="quick-btn">+5</button>
                <button onclick="addPoints(${team.id}, 10)" class="quick-btn">+10</button>
                <button onclick="subtractPoints(${team.id}, 1)" class="quick-btn subtract">-1</button>
            </div>
        `;
        
        managementList.appendChild(teamItem);
    });
}

// Update team name
function updateTeamName(teamId, newName) {
    const team = teams.find(t => t.id === teamId);
    if (team && newName.trim()) {
        team.name = newName.trim();
        saveTeamsToStorage();
        populateTeamSelect();
        updateLeaderboard();
        showNotification(`Team renamed to "${team.name}"`, 'success');
    }
}

// Update team score
function updateTeamScore(teamId, newScore) {
    const team = teams.find(t => t.id === teamId);
    if (team) {
        team.score = Math.max(0, parseInt(newScore) || 0);
        saveTeamsToStorage();
        updateLeaderboard();
        showNotification(`${team.name} score updated to ${team.score}`, 'success');
    }
}

// Quick add points
function addPoints(teamId, points) {
    const team = teams.find(t => t.id === teamId);
    if (team) {
        team.score += points;
        saveTeamsToStorage();
        updateLeaderboard();
        updateTeamManagement();
        showNotification(`Added ${points} points to ${team.name}`, 'success');
    }
}

// Quick subtract points
function subtractPoints(teamId, points) {
    const team = teams.find(t => t.id === teamId);
    if (team) {
        team.score = Math.max(0, team.score - points);
        saveTeamsToStorage();
        updateLeaderboard();
        updateTeamManagement();
        showNotification(`Subtracted ${points} points from ${team.name}`, 'info');
    }
}

// Reset all scores
function resetScores() {
    if (confirm('Are you sure you want to reset all scores? This action cannot be undone.')) {
        teams.forEach(team => team.score = 0);
        saveTeamsToStorage();
        updateLeaderboard();
        updateTeamManagement();
        showNotification('All scores have been reset!', 'info');
    }
}

// Export data
function exportData() {
    const data = {
        teams: teams,
        exportDate: new Date().toISOString(),
        version: '1.0'
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `eba-bootcamp-leaderboard-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    showNotification('Data exported successfully!', 'success');
}

// Import data
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            if (data.teams && Array.isArray(data.teams)) {
                teams = data.teams;
                saveTeamsToStorage();
                populateTeamSelect();
                updateLeaderboard();
                updateTeamManagement();
                showNotification('Data imported successfully!', 'success');
            } else {
                showNotification('Invalid file format', 'error');
            }
        } catch (error) {
            showNotification('Error reading file', 'error');
        }
    };
    reader.readAsText(file);
}

// Update the leaderboard display
function updateLeaderboard() {
    const leaderboardList = document.getElementById('leaderboardList');
    const sortedTeams = [...teams].sort((a, b) => b.score - a.score);
    
    leaderboardList.innerHTML = '';
    
    sortedTeams.forEach((team, index) => {
        const rank = index + 1;
        const teamItem = document.createElement('div');
        teamItem.className = `team-item rank-${rank <= 3 ? rank : 'other'}`;
        
        teamItem.innerHTML = `
            <div class="team-rank">#${rank}</div>
            <div class="team-name">${team.name}</div>
            <div class="team-score">${team.score}</div>
        `;
        
        leaderboardList.appendChild(teamItem);
        
        setTimeout(() => {
            teamItem.style.opacity = '1';
            teamItem.style.transform = 'translateX(0)';
        }, index * 100);
    });
}

// Show notification messages
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add enter key support for points input
document.addEventListener('DOMContentLoaded', function () {
    const pointsInput = document.getElementById('pointsInput');
    pointsInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            awardPoints();
        }
    });
});