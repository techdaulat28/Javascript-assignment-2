function getWeather() {

  var city = document.getElementById("city").value;
  var apiKey = fd79af62c0080c069b86d302df35b343;

  var url = "https://api.openweathermap.org/data/2.5/weather?q="
            + city + "&appid=" + apiKey + "&units=metric";

  fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {

      if (data.cod == "404") {
        document.getElementById("result").innerHTML = "City not found";
        return;
      }

      var temp = data.main.temp;
      var weather = data.weather[0].main;

      document.getElementById("result").innerHTML =
        "Temperature: " + temp + "°C <br>" +
        "Weather: " + weather;
    })
    .catch(function(error) {
      document.getElementById("result").innerHTML = "Error fetching data";
      console.log(error);
    });
}