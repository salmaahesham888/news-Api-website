
//weather

const weatherapikey = 'b1b25a8d336709bb3f0276fe6addd2bd';
const city = "Cairo";
const countryCode = "EG";
const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city},${countryCode}&appid=${weatherapikey}&units=metric`;

fetch(weatherUrl)
  .then(res => res.json())
  .then(data => {
    console.log(data);
    // Display temperature
    document.getElementById("weather").innerHTML = `${data.main.temp}°C`;
    
    // Set icon source
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    document.getElementById("weatherIcon").setAttribute("src", iconUrl);
  })
  .catch(err => console.error("Error fetching weather:", err));

//newscards

const newsapikey = "pub_1b25e4ee703743a39ba4fe316f1f39db";
const newsurl = `https://newsdata.io/api/1/latest?apikey=${newsapikey}&category=sports,entertainment&language=en`;

fetch(newsurl)
.then(res => res.json())
.then(data => {

    const newsContainer = document.getElementById("news");

    data.results.slice(0,16).forEach(article => {

        newsContainer.innerHTML += `
        <div class="card">
            <img src="${article.image_url || 'https://via.placeholder.com/300x200'}" class="card-img-top" onerror="this.src='https://via.placeholder.com/300x200'">
            <div class="card-body">
                <h5 class="card-title">${article.title}</h5>
                <p class="text-muted small">${article.pubDate}</p>
                <a href="${article.link}" target="_blank" class="btn btn-primary btn-sm">Read More</a>
            </div>
        </div>
        `;

    });

})
.catch(error => console.log(error));
//currency apikey
 

async function getRates() {

    const apiKey = "3417c66ca07e4695813c3e12";

    // USD → EGP
    let usdResponse = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`);
    let usdData = await usdResponse.json();
    let usdToEgp = usdData.conversion_rates.EGP;

    // SAR → EGP
    let sarResponse = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/SAR`);
    let sarData = await sarResponse.json();
    let sarToEgp = sarData.conversion_rates.EGP;

    document.getElementById("usd").innerHTML = usdToEgp;
    document.getElementById("sar").innerHTML = sarToEgp;

    console.log("1 USD = " + usdToEgp + " EGP");
    console.log("1 SAR = " + sarToEgp + " EGP");
}

getRates();



//live matches 
const SPORTSapikey = "ccb9a8f1a117e3d90866aa849b368bc57791612d48579d13fe633eebdfd9ec1f";

const sporturl = `https://apiv2.allsportsapi.com/football/?met=Livescore&APIkey=${SPORTSapikey}`;

fetch(sporturl)
.then(res => res.json())
.then(data => {

    if (data.result && data.result.length > 0) {

        let match = data.result[0];

        document.getElementById("team1").innerHTML = match.event_home_team;
        document.getElementById("team2").innerHTML = match.event_away_team;

        document.getElementById("score").innerHTML =match.event_final_result
       

        document.getElementById("myImage1").setAttribute("src", match.home_team_logo);
        document.getElementById("myImage2").setAttribute("src", match.away_team_logo);

    } 
    
    else {

        document.querySelector(".widget-box1").innerHTML =
        "<p class='text-center text-muted'>No Live Matches Now</p>";

    }

});