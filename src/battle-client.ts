import type { ContributionData } from './contrib-types';

// GitHub contribution color palette (light mode)
const GITHUB_COLORS = [
  '#ebedf0', // 0
  '#9be9a8', // 1
  '#40c463', // 2
  '#30a14e', // 3
  '#216e39', // 4
];

function createGrid(weeks: ContributionData['weeks']): HTMLElement {
  const grid = document.createElement('div');
  grid.style.display = 'grid';
  grid.style.gridTemplateColumns = `repeat(${weeks.length}, 1fr)`;
  grid.style.gap = '2px';
  grid.style.margin = '0.5em 0';
  for (let i = 0; i < weeks.length; i++) {
    const week = weeks[i];
    const col = document.createElement('div');
    col.style.display = 'flex';
    col.style.flexDirection = 'column';
    for (const day of week.days) {
      const sq = document.createElement('div');
      sq.title = `${day.date}: ${day.count} contributions`;
      sq.style.width = '14px';
      sq.style.height = '14px';
      sq.style.background = day.color || GITHUB_COLORS[0];
      sq.style.borderRadius = '2px';
      col.appendChild(sq);
    }
    grid.appendChild(col);
  }
  return grid;
}

function renderUserPanel(data: ContributionData): HTMLElement {
  const panel = document.createElement('div');
  panel.style.display = 'flex';
  panel.style.flexDirection = 'column';
  panel.style.alignItems = 'center';
  panel.style.flex = '1';
  panel.innerHTML = `
    <div style="font-weight:600;font-size:1.1em;">${data.username}</div>
    <div style="margin:0.2em 0 0.5em 0;font-size:0.95em;">${data.totalContributions} contributions</div>
    <div style="font-size:0.85em;color:#666;">${data.startDate} to ${data.endDate}</div>
  `;
  panel.appendChild(createGrid(data.weeks));
  return panel;
}

function showError(msg: string) {
  const area = document.getElementById('resultsArea');
  if (area) {
    area.innerHTML = `<div class="error-message shake">${msg}</div>`;
    // Remove shake after animation so it can retrigger
    const errorDiv = area.querySelector('.error-message');
    if (errorDiv) {
      errorDiv.addEventListener('animationend', () => {
        errorDiv.classList.remove('shake');
      }, { once: true });
    }
  }
}

function showLoading() {
  const area = document.getElementById('resultsArea');
  if (area) area.innerHTML = '<div>Loading battle...</div>';
}

function showBattle(data1: ContributionData, data2: ContributionData) {
  const area = document.getElementById('resultsArea');
  if (!area) return;
  area.innerHTML = '';
  const row = document.createElement('div');
  row.style.display = 'flex';
  row.style.alignItems = 'center';
  row.style.justifyContent = 'space-between';
  row.style.gap = '1.5em';
  row.appendChild(renderUserPanel(data1));
  const vs = document.createElement('div');
  vs.textContent = 'VS';
  vs.style.fontWeight = 'bold';
  vs.style.fontSize = '1.5em';
  vs.style.margin = '0 0.5em';
  vs.style.color = '#222';
  row.appendChild(vs);
  row.appendChild(renderUserPanel(data2));
  area.appendChild(row);
}

async function fetchContrib(username: string): Promise<ContributionData> {
  const res = await fetch(`/api/contributions/${encodeURIComponent(username)}`);
  if (!res.ok) throw new Error('User not found or API error');
  return res.json();
}

export function setupBattlePage() {
  const player1 = document.getElementById('player1') as HTMLInputElement;
  const player2 = document.getElementById('player2') as HTMLInputElement;
  const battleBtn = document.getElementById('battleBtn') as HTMLButtonElement;
  const battleForm = document.getElementById('battleForm') as HTMLFormElement;

  function updateButtonState() {
    battleBtn.disabled = !(player1.value.trim() && player2.value.trim());
  }
  player1.addEventListener('input', updateButtonState);
  player2.addEventListener('input', updateButtonState);

  async function handleBattle(e?: Event) {
    if (e) e.preventDefault();
    const user1 = player1.value.trim();
    const user2 = player2.value.trim();
    // Remove previous error states
    player1.classList.remove('input-error');
    player2.classList.remove('input-error');
    let errorMsg = '';
    if (!user1 && !user2) {
      errorMsg = 'Please enter both usernames.';
      player1.classList.add('input-error');
      player2.classList.add('input-error');
    } else if (!user1) {
      errorMsg = 'Player 1 username is required.';
      player1.classList.add('input-error');
    } else if (!user2) {
      errorMsg = 'Player 2 username is required.';
      player2.classList.add('input-error');
    } else if (!/^[a-zA-Z0-9-]{1,39}$/.test(user1)) {
      errorMsg = 'Player 1 username is invalid.';
      player1.classList.add('input-error');
    } else if (!/^[a-zA-Z0-9-]{1,39}$/.test(user2)) {
      errorMsg = 'Player 2 username is invalid.';
      player2.classList.add('input-error');
    }
    if (errorMsg) {
      showError(errorMsg);
      // Focus first errored input
      if (player1.classList.contains('input-error')) player1.focus();
      else if (player2.classList.contains('input-error')) player2.focus();
      return;
    }
    showLoading();
    try {
      const [data1, data2] = await Promise.all([
        fetchContrib(user1),
        fetchContrib(user2)
      ]);
      showBattle(data1, data2);
    } catch (err: any) {
      // Try to parse API error for invalid username
      if (err && err.message && err.message.includes('Invalid or missing username')) {
        showError('One or both usernames are invalid.');
      } else {
        showError('Error: ' + (err.message || err));
      }
    }
  }

  battleForm.addEventListener('submit', handleBattle);
  // Accessibility: Enter triggers battle, Tab order is natural by DOM, focus first input on load
  player1.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleBattle(e);
    }
  });
  player2.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleBattle(e);
    }
  });
  // Focus first input on load for keyboard users
  player1.focus();
}

// Auto-init if on battle page
if (document.getElementById('battleForm')) {
  setupBattlePage();
}
