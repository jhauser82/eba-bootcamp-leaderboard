// Team data structure
let teams = [];

// API base URL
const API_BASE = window.location.origin;

// Initialize the app
document.addEventListener('DOMContentLoaded', function () {
    loadTeamsFromAPI();
    
    // Add enter key support for points input
    const pointsInput = document.getElementById('pointsInput');
    if (pointsInput) {
        pointsInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                awardPoints();
            }
        });
    }
});

// Load teams from API
async function loadTeamsFromAPI() {
    try {
        const response = await fetch(`${API_BASE}/api/teams`);
        const data = await response.json();
        teams = data.teams || [];
        populateTeamSelect();
        updateLeaderboard();
        updateTeamManagement();
    } catch (error) {
        console.error('Failed to load teams:', error);
        showNotification('Failed to load team data', 'error');
    }
}

// Save teams to API
async function saveTeamsToAPI() {
    try {
        const response = await fetch(`${API_BASE}/api/teams`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ teams })
        });
        
        if (!response.ok) {
            throw new Error('Failed to save data');
        }
        
        return await response.json();
    } catch (error) {
        console.error('Failed to save teams:', error);
        showNotification('Failed to save changes', 'error');
        throw error;
    }
}

// Populate the team selection dropdown
function populateTeamSelect() {
    const select = document.getElementById('teamSelect');
    if (!select) return;
    
    select.innerHTML = '<option value="">Select Team</option>';
    
    teams.forEach(team => {
        const option = document.createElement('option');
        option.value = team.id;
        option.textContent = team.name;
        select.appendChild(option);
    });
}

// Award points to a team
async function awardPoints() {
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
        
        try {
            await saveTeamsToAPI();
            updateLeaderboard();
            updateTeamManagement();
            
            teamSelect.value = '';
            pointsInput.value = '';
            
            showNotification(`Awarded ${points} points to ${team.name}!`, 'success');
        } catch (error) {
            // Revert the change if save failed
            team.score -= points;
        }
    }
}

// Update team management interface
function updateTeamManagement() {
    const managementList = document.getElementById('teamManagementList');
    if (!managementList) return;
    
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
async function updateTeamName(teamId, newName) {
    const team = teams.find(t => t.id === teamId);
    if (team && newName.trim()) {
        const oldName = team.name;
        team.name = newName.trim();
        
        try {
            await saveTeamsToAPI();
            populateTeamSelect();
            updateLeaderboard();
            showNotification(`Team renamed to "${team.name}"`, 'success');
        } catch (error) {
            team.name = oldName; // Revert on error
            updateTeamManagement();
        }
    }
}

// Update team score
async function updateTeamScore(teamId, newScore) {
    const team = teams.find(t => t.id === teamId);
    if (team) {
        const oldScore = team.score;
        team.score = Math.max(0, parseInt(newScore) || 0);
        
        try {
            await saveTeamsToAPI();
            updateLeaderboard();
            showNotification(`${team.name} score updated to ${team.score}`, 'success');
        } catch (error) {
            team.score = oldScore; // Revert on error
            updateTeamManagement();
        }
    }
}

// Quick add points
async function addPoints(teamId, points) {
    const team = teams.find(t => t.id === teamId);
    if (team) {
        team.score += points;
        
        try {
            await saveTeamsToAPI();
            updateLeaderboard();
            updateTeamManagement();
            showNotification(`Added ${points} points to ${team.name}`, 'success');
        } catch (error) {
            team.score -= points; // Revert on error
        }
    }
}

// Quick subtract points
async function subtractPoints(teamId, points) {
    const team = teams.find(t => t.id === teamId);
    if (team) {
        const oldScore = team.score;
        team.score = Math.max(0, team.score - points);
        
        try {
            await saveTeamsToAPI();
            updateLeaderboard();
            updateTeamManagement();
            showNotification(`Subtracted ${points} points from ${team.name}`, 'info');
        } catch (error) {
            team.score = oldScore; // Revert on error
        }
    }
}

// Reset all scores
async function resetScores() {
    if (confirm('Are you sure you want to reset all scores? This action cannot be undone.')) {
        try {
            const response = await fetch(`${API_BASE}/api/reset`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to reset scores');
            }
            
            const data = await response.json();
            teams = data.data.teams;
            
            populateTeamSelect();
            updateLeaderboard();
            updateTeamManagement();
            showNotification('All scores have been reset!', 'info');
        } catch (error) {
            showNotification('Failed to reset scores', 'error');
        }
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
    reader.onload = async function(e) {
        try {
            const data = JSON.parse(e.target.result);
            if (data.teams && Array.isArray(data.teams)) {
                teams = data.teams;
                await saveTeamsToAPI();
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
    if (!leaderboardList) return;
    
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