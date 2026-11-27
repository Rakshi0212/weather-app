import { useState, useEffect } from "react";
import './App.css';

function App(){

  //api key
  const API_KEY = "271a0ffeea3fdceb93b2a31413a1a3a2";

  //react states
  const [city, setCity]= useState("karkala");
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getweather = async(cityname) => {
    setLoading(true);
    setError("");
    try{
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url);
      const data = await response.json();

      if(!response.ok){
        throw new Error(data.message);
      }

      setWeather(data);
      setCity(data.name);
    }catch(err){
      setError("City not found!");
      setWeather(null);
    }
    setLoading(false);
  }

  useEffect(() => {
      getweather("karkala");
  }, [])

  const handleSearch = () => {
    if(search.trim() != ""){
      getweather(search.trim());
      setSearch("");
    }
  }

  return(
    <div className="app">
        <h1>Weather App</h1>

        <p className="subtitle">
            Check weather conditions of any city
        </p>

        <div className="search-box">
            <input type="text" placeholder="Enter city name.." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
            onKeyDown={(e) => {
              if(e.key == "Enter"){
                handleSearch();
              }
            }}/>

            <button onClick={handleSearch}>search</button>
        </div>

        {loading &&(
          <p className="message">loading the weather....</p>
        )}

        {error &&(
          <p className="error">{error}</p>
        )}

        {weather && !loading &&(
            <div className="weather-card">
              <h2>{weather.name}, {weather.sys.country}</h2>

              <h1>{Math.round(weather.main.temp)}℃</h1>

              <div className="weather-details">
                <div className="detail">
                  <p>Feels Like</p>
                  <h3>{Math.round(weather.main.feels_like)}℃</h3>
                </div>

                 <div className="detail">
                  <p>Humidity</p>
                  <h3>{weather.main.humidity}%</h3>
                </div>

                <div className="detail">
                  <p>Wind Speed</p>
                  <h3>{Math.round(weather.wind.speed)} m/s</h3>
                </div>

                <div className="detail">
                  <p>Pressure</p>
                  <h3>{weather.main.pressure} hPa</h3>
                </div>
              </div>

            </div>
        )}
    </div>
  )
}

export default App;