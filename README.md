### Weather App

A simple weather dashboard built with vanilla JavaScript. This project uses the **Visual Crossing Weather API** to retrieve real-time data and update the interface dynamically.

![App Screenshot](images/app_screenshot.png)

### Features

-   **Live Search:** Enter a city name to get current weather data.
-   **Unit Toggle:** Switch between Celsius and Fahrenheit.
-   **Dynamic Styling:** The background color updates based on the current temperature.
-   **Error Handling:** Validates city names and handles API connection issues.

### Technical Details

-   **Fetch API:** Used to communicate with the Weather API.
-   **Async/Await:** Ensures smooth data handling without blocking the main thread.
-   **ES6 Modules:** The logic is split into separate files for better organization and maintainability.
-   **DOM Manipulation:** Updates the user interface instantly without page reloads.
