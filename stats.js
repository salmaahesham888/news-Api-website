const apiKey = "ccb9a8f1a117e3d90866aa849b368bc57791612d48579d13fe633eebdfd9ec1f";

// URLs
const topScorersUrl = `https://apiv2.allsportsapi.com/football/?&met=Topscorers&leagueId=207&APIkey=${apiKey}`;
const cardsUrl = `https://apiv2.allsportsapi.com/football/?&met=Teams&teamId=96&APIkey=${apiKey}`;

// tbody elements
const scorersContainer = document.getElementById("topscorers-body");
const cardsContainer = document.getElementById("cards-body");
//sorting
// arrays لتخزين البيانات
let scorersData = [];
let playersCards = [];
let teamData = null;


// =======================
// Fetch Top Scorers
// =======================

async function fetchTopScorers() {

  try {

    const response = await fetch(topScorersUrl);
    const data = await response.json();

    if (!data.result || data.result.length === 0) {
      scorersContainer.innerHTML = "<tr><td colspan='4'>No data available</td></tr>";
      return;
    }

    scorersData = data.result;

    renderScorers(scorersData);

  } catch (error) {

    console.error("Error fetching top scorers:", error);
    scorersContainer.innerHTML = "<tr><td colspan='4'>Failed to load data</td></tr>";

  }

}


// =======================
// Render Scorers
// =======================

function renderScorers(players) {

  scorersContainer.innerHTML = "";

  players.forEach(player => {

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${player.player_name}</td>
        <td>${player.team_name}</td>
        <td>${player.goals}</td>
        <td>${player.assists}</td>
    `;

    scorersContainer.appendChild(row);

  });

}


// =======================
// Sort By Goals
// =======================
// sort take paramaters and compare between them


function sortByGoals() {

  
  
  const sorted = [...scorersData].sort((a,b) =>{
    
    console.log(a);
    
    
    return a.goals - b.goals});
    
  renderScorers(sorted);
  
  console.log(scorersData);
}



// =======================
// Fetch Cards
// =======================

async function fetchCards() {

  try {

    const response = await fetch(cardsUrl);
    const data = await response.json();

    if (!data.result || !data.result[0] || !data.result[0].players) {
      cardsContainer.innerHTML = "<tr><td colspan='4'>No data available</td></tr>";
      return;
    }

    const team = data.result[0];
    const players = team.players;

    playersCards = players;
    teamData = team;

    renderCards(playersCards);

  } catch (error) {

    console.error("Error fetching cards:", error);
    cardsContainer.innerHTML = "<tr><td colspan='4'>Failed to load data</td></tr>";

  }

}



// =======================
// Render Cards
// =======================

function renderCards(players) {

  cardsContainer.innerHTML = "";

  players.forEach(player => {

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>
        <img src="${player.player_image || 'placeholder.png'}" width="30" class="me-2">
        ${player.player_name}
      </td>

      <td>
        <img src="${teamData.team_logo}" width="30" class="me-2">
        ${teamData.team_name}
      </td>

      <td>${player.player_yellow_cards || 0}</td>

      <td>${player.player_red_cards || 0}</td>
    `;

    cardsContainer.appendChild(row);

  });

}



// =======================
// Sort Yellow Cards
// =======================

function sortYellow() {

  const sorted = [...playersCards].sort(
    (a,b) => b.player_yellow_cards - a.player_yellow_cards
  );

  renderCards(sorted);

}



// =======================
// Sort Red Cards
// =======================

function sortRed() {

  const sorted = [...playersCards].sort(
    (a,b) => b.player_red_cards - a.player_red_cards
  );

  renderCards(sorted);

}



// =======================
// Load Data
// =======================

document.addEventListener("DOMContentLoaded", () => {

  fetchTopScorers();
  fetchCards();

});