# WeatherNow

A small weather page in plain HTML, CSS and JavaScript. Type an Indian city to see its current temperature, conditions, humidity, wind speed and sunrise time.

It practises `fetch`, `async`/`await`, destructuring and updating the page from an API response. Data comes from [OpenWeatherMap](https://openweathermap.org/api).

## Run it

1. Get a free API key from OpenWeatherMap.
2. Put it in `API_KEY` at the top of `script.js`.
3. Open `index.html` in a browser.

## Limitations

- Searches are limited to India (`,IN` in the request).
- The key sits in browser code, where any visitor can read it. A public version should call the API through a small server.
- Sunrise is shown in the viewer's time zone.
