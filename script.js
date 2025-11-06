function getWeather() {
  const city = document.getElementById('cityInput').value;

  fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
    .then(res => res.json())
    .then(data => {
      if (!data.results || data.results.length === 0) {
        document.getElementById('weather').innerText = 'City not found.';
        return;
      }

      const lat = data.results[0].latitude;
      const lon = data.results[0].longitude;

      return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    })
    .then(res => res.json())
    .then(data => {
      const temp = data.current_weather.temperature;
      const wind = data.current_weather.windspeed;
      document.getElementById('weather').innerText = `Temperature: ${temp}°C, Wind Speed: ${wind} km/h`;
    })
    .catch(err => {
      document.getElementById('weather').innerText = 'Error fetching weather.';
    });
}
