function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const resultDiv = document.getElementById('weatherResult');

  if (city === "") {
    resultDiv.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  const apiKey = 'dd4fa5c0c68b4888a49194307251209';
  const apiUrl = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

  resultDiv.innerHTML = "<p>Loading...</p>";

  fetch(apiUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error('City not found or API error.');
      }
      return response.json();
    })
    .then(data => {
      const name = data.location.name;
      const region = data.location.region;
      const country = data.location.country;
      const tempC = data.current.temp_c;
      const condition = data.current.condition.text;
      const humidity = data.current.humidity;
      const wind = data.current.wind_kph;

      resultDiv.innerHTML = `
        <h2>${name}, ${region}, ${country}</h2>
        <p><strong>Temperature:</strong> ${tempC} °C</p>
        <p><strong>Condition:</strong> ${condition}</p>
        <p><strong>Humidity:</strong> ${humidity}%</p>
        <p><strong>Wind:</strong> ${wind} kph</p>
      `;
    })
    .catch(error => {
      resultDiv.innerHTML = `<p>Error: ${error.message}</p>`;
    });
}
