import React from "react";
import { useState } from "react";
import  "./App.module.css";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {
    if (!city) return;

    try {
      const res = await fetch(`https://wttr.in/${city}?format=j1`);
      const data = await res.json();
      setWeather(data);
    } catch (error) {
      console.error("Erreur :", error);
    }
  };

  return (
    <div style={{ fontFamily: "Arial", padding: 20 }}>
      <h2>🌤️ Weather App </h2>

      <input
        type="text"
        placeholder="Entrer une ville..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: 10, width: 200, marginRight: 10 }}
      />

      <button onClick={getWeather} style={{ padding: 10 }}>
        Get Weather
      </button>

      {weather && (
        <div style={{ marginTop: 20, 
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          borderRadius: '10px',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          padding: '20px',
          maxWidth: '300px',
        }}>
          <h3 style={{ marginBottom: 10 ,textAlign: 'center'}} >
            {city.toUpperCase()}
          </h3>

          <p>🌡 Température : {weather.current_condition[0].temp_C}°C</p>
          <p>🌥 Condition : {weather.current_condition[0].weatherDesc[0].value}</p>
          <p>💨 Vent : {weather.current_condition[0].windspeedKmph} km/h</p>
          <p>💧 Humidité : {weather.current_condition[0].humidity}%</p>
        </div>
      )}
    </div>
  );
}
