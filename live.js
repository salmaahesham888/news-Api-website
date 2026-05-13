





const API_KEY = 'ccb9a8f1a117e3d90866aa849b368bc57791612d48579d13fe633eebdfd9ec1f';
const fixturesUrl = `https://apiv2.allsportsapi.com/football/?met=Fixtures&APIkey=${API_KEY}&leagueId=152&from=2025-08-01&to=2026-05-30`;

let allMatches = [];

async function loadLeagueMatches() {
  let liveCount = 0;

  try {

    const response = await fetch(fixturesUrl);
    const data = await response.json();

    if (!data.result) return;

    allMatches = data.result;

    displayMatches(allMatches);

  } catch (err) {
    console.error(err);
  }
}

function displayMatches(matches) {

  let liveCount = 0;

  const liveContainer = document.getElementById('liveMatches');
  const upcomingContainer = document.getElementById('upcomingMatches');
  const finishedContainer = document.getElementById('finishedMatches');

  liveContainer.innerHTML = '';
  upcomingContainer.innerHTML = '';
  finishedContainer.innerHTML = '';

  matches.forEach(match => {

    let scoreDisplay = '';
    const status = match.event_status;

    if (status === 'Finished') {

      scoreDisplay = match.event_final_result;
      finishedContainer.appendChild(createMatchHTML(match, scoreDisplay));

    } 
    else if (status === 'Live') {

      scoreDisplay = match.event_final_result || "0 - 0";
      liveContainer.appendChild(createMatchHTML(match, scoreDisplay));
      liveCount++;

    } 
    else {

      scoreDisplay = `${match.event_date} | ${match.event_time}`;
      upcomingContainer.appendChild(createMatchHTML(match, scoreDisplay));

    }

  });

  if (liveCount === 0) {
    liveContainer.innerHTML = '<p>No live matches</p>';
  }
}

function createMatchHTML(match, scoreDisplay) {

  const div = document.createElement('div');
  div.classList.add("match-card");

  div.innerHTML = `
    <div class="team home">
      <img src="${match.home_team_logo}" alt="logo">
      <span>${match.event_home_team}</span>
    </div>

    <div class="match-info">
      <div class="score">${scoreDisplay}</div>
      <div class="status-badge">${match.event_status}</div>
    </div>

    <div class="team away">
      <span>${match.event_away_team}</span>
      <img src="${match.away_team_logo}" alt="logo">
    </div>
  `;

  return div;
}

function applyFilters() {

  const dateValue = document.getElementById("dateFilter").value;
  const timeValue = document.getElementById("timeFilter").value;

  const filteredMatches = allMatches.filter(match => {  //loop on data.result = all matches

    let dateMatch = true;
    let timeMatch = true;

    if (dateValue) {
      dateMatch = match.event_date === dateValue;
    }

    if (timeValue) {
      timeMatch = match.event_time.startsWith(timeValue);
    }

    return dateMatch && timeMatch;

  });

  displayMatches(filteredMatches);
}

function resetFilters() {

  document.getElementById("dateFilter").value = "";
  document.getElementById("timeFilter").value = "";

  displayMatches(allMatches);
}

loadLeagueMatches();