console.log("☁️ Welcome to Weather App");
console.log("");

import "./dom.js";
import "../index.css";

async function getWeatherReport(name) {
    try {
        let response = await fetch(
            `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${name}?key=7XTLNPWQ5CBMHW5F83WB5MZ6P`
        );
        if (!response.ok) throw new Error("City not found");

        let json = await response.json();

        // console.log(json);
        let locationName = json.resolvedAddress;
        let temp = json.currentConditions.temp;
        let cel = (temp - 32) * (5 / 9);
        console.log(`${locationName}'s current temp is ${cel.toFixed(1)}°C`);

        return json;
    } catch (e) {
        console.error(`Couldn't load json file ${e.message}`);
    }
}

async function getApiValues(currentCity) {
    console.log("Loading...");

    let json = await getWeatherReport(currentCity);

    if (!json) {
        throw new Error("No data received");
    }
    // console.log("logging json", json);

    const name = json.resolvedAddress;
    const temp = json.currentConditions.temp;
    const text = json.currentConditions.conditions;
    const speed = json.currentConditions.windspeed;
    const feelslike = json.currentConditions.feelslike;
    const humidity = json.currentConditions.humidity;
    //     const {
    //     temp,
    //     conditions: text,
    //     windspeed: speed,
    //     feelslike: feelsLike,
    //     humidity
    // } = json.currentConditions;

    return {
        name,
        temp,
        text,
        speed,
        feelslike,
        humidity,
    };
}

export { getApiValues };
