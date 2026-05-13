





  //standing
const sportapikey = "ccb9a8f1a117e3d90866aa849b368bc57791612d48579d13fe633eebdfd9ec1f"; 
const sportstanding = `https://apiv2.allsportsapi.com/football/?&met=Standings&leagueId=207&APIkey=${sportapikey}`;
const container = document.getElementById("standings-body");

fetch(sportstanding)
  .then(res => {
    if (!res.ok) throw new Error("Network response was not ok");
    return res.json();
  })
  .then(data => {
    // Check if result exists and contains the 'total' standings array
    const teams = data.result && data.result.total ? data.result.total : null;

    if (!teams) {
      container.innerHTML = "<tr><td colspan='10'>No standings data found.</td></tr>";
      return;
    }

    container.innerHTML = ""; // Clear loader/previous data

    teams.forEach(team => {
      const tr = document.createElement("tr");
      // Using template literals to build the row
      tr.innerHTML = `
        <td>${team.standing_place}</td>
        <td class="team">
          <img src="${team.team_logo}" alt="" width="24" onerror="this.src='default-logo.png'">
          <strong>${team.standing_team}</strong>
        </td>
        <td>${team.standing_P}</td>
        <td>${team.standing_W}</td>
        <td>${team.standing_D}</td>
        <td>${team.standing_L}</td>
        <td>${team.standing_F}</td>
        <td>${team.standing_A}</td>
        <td>${team.standing_GD}</td>
        <td><strong>${team.standing_PTS}</strong></td>
      `;
      container.appendChild(tr);
    });
  })
  .catch(err => {
    console.error("Fetch error:", err);
    container.innerHTML = "<tr><td colspan='10'>Error loading data. Please try again later.</td></tr>";
  });