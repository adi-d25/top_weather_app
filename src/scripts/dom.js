import { getApiValues } from "./index.js";

let ipLocation = document.getElementById("ipLocation");
let btn = document.querySelector("button");

let unitToggle = document.getElementById("unit-toggle");

// export let toggleName;
let currentCity = "London";

let locationName = document.querySelector(".location-name");
let locationTemp = document.querySelector(".location-temp");
let conditionText = document.querySelector(".condition-text");
let weatherEmoji = document.querySelector(".weather-emoji");

let windSpeed = document.getElementById("windSpeed");
let feelsLike = document.getElementById("feelsLike");
let humidity = document.getElementById("humidity");

// Array of (temp range, emoji, color) -> OBJs
const weatherMapping = [
    { range: [-Infinity, 32], emoji: "❄️", color: "rgb(9, 156, 172)" }, // Icy Blue
    { range: [33, 50], emoji: "☁️", color: "#6b9bb3ff" }, // Cold Gray
    { range: [51, 68], emoji: "🌤️", color: "#bbb378ff" }, // Soft Yellow
    { range: [69, 86], emoji: "☀️", color: "#cd8923ff" }, // Warm Orange
    { range: [87, Infinity], emoji: "🔥", color: "#ff8a65" }, // Hot Red/Orange
];

let currentEmoji;
let bgColor = "rgb(9, 156, 172)";

function displayElements(values, temp) {
    // CAPITALIZE -> Location Name
    let name = function () {
        return values.name.charAt(0).toUpperCase() + values.name.slice(1);
    };

    locationName.textContent = name();
    locationTemp.textContent = `${temp.toFixed(2)}${unitToggle.textContent}`;
    conditionText.textContent = values.text;
    weatherEmoji.textContent = currentEmoji;
    windSpeed.textContent = `${values.speed}mph`;
    feelsLike.textContent = values.feelslike;
    humidity.textContent = values.humidity;

    document.body.style = `background: ${bgColor}`;
}

btn.addEventListener("click", async (e) => {
    e.preventDefault();

    // toggleName = ipLocation.value;
    currentCity = ipLocation.value;

    try {
        // GET JSON VALUES
        let values = await getApiValues(currentCity);

        let displayTemp = isCelsius
            ? (values.temp - 32) * (5 / 9)
            : values.temp;

        // maps temp -> EMOJI
        currentEmoji = weatherMapping.find(
            (item) =>
                displayTemp >= item.range[0] && displayTemp <= item.range[1]
        ).emoji;

        // maps temp -> BODY BACKGROUND
        bgColor = weatherMapping.find(
            (item) =>
                displayTemp >= item.range[0] && displayTemp <= item.range[1]
        ).color;

        // display -> HTML
        displayElements(values, displayTemp);
        ipLocation.value = "";
    } catch (e) {
        console.error("Failed to display weather:", e);
    }
});

let isCelsius = false;

unitToggle.addEventListener("click", async (e) => {
    isCelsius = !isCelsius;
    unitToggle.textContent = isCelsius ? "°C" : "°F";

    e.preventDefault();

    try {
        let values = await getApiValues(currentCity);

        let displayTemp = isCelsius
            ? (values.temp - 32) * (5 / 9)
            : values.temp;

        displayElements(values, displayTemp);
        ipLocation.value = "";
    } catch (e) {
        console.error("Failed to display weather:", e);
    }
});

// ---------------------------------------------------------------------
// DEFAULT DISPLAY

async function defaultDisplay() {
    currentCity = ipLocation.value || "London";

    let values = await getApiValues(currentCity);

    currentEmoji = weatherMapping.find(
        (item) => values.temp >= item.range[0] && values.temp <= item.range[1]
    ).emoji;

    bgColor = weatherMapping.find(
        (item) => values.temp >= item.range[0] && values.temp <= item.range[1]
    ).color;

    displayElements(values, values.temp);
    ipLocation.value = "";
}

defaultDisplay();
