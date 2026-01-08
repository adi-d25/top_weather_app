console.log("☁️ Welcome to Weather App");
console.log("");

async function consoleWeatherReport() {
    try {
        let response = await fetch(
            `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/London?key=7XTLNPWQ5CBMHW5F83WB5MZ6P`
        );
        let json = await response.json();
        console.log(json);

        let location = json.resolvedAddress;
        let temp = json.days[0].temp;
        let cel = (temp - 32) * (5 / 9);

        console.log(`${location}'s current temp is ${cel.toPrecision(2)}C`);
    } catch (e) {
        console.log(`Couldn't load json file ${e}`);
    }
}

consoleWeatherReport();
