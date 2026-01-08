// EXTRAS

// async function consoleWeatherReport() {
//     try {
//         let response = await fetch(
//             `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/London?key=YOUR_KEY`
//         );
//         let json = await response.json();
//         console.log(json);

//         let locationName = json.resolvedAddress;
//         let temp = json.days[0].temp;
//         let cel = (temp - 32) * (5 / 9);

//         console.log(`${locationName}'s current temp is ${cel.toPrecision(2)}C`);
//     } catch (e) {
//         console.log(`Couldn't load json file ${e}`);
//     }
// }

// consoleWeatherReport();
