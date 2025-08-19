import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [temp, setTemp] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  function handleCity(evt) {
    setCity(evt.target.value);
  }

  async function getWeather() {
    if (!city.trim()) {
      setErr("Please enter a city name.");
      return;
    }
    setErr("");
    setLoading(true);

    try {
      const res = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
        params: {
          q: city,
          appid: "aa0d00371370dc6bf56bee581b7b4da8",
          units: "metric",
        },
      });

      setWeather(res.data.weather?.[0]?.main ?? "");
      setDesc(res.data.weather?.[0]?.description ?? "");
      setTemp(Math.round(res.data.main?.temp ?? 0));
    } catch (e) {
      const code = e.response?.status;
      if (code === 401) setErr("Invalid API key.");
      else if (code === 404) setErr("City not found. Check spelling.");
      else if (code === 429) setErr("Rate limit reached. Try again in a minute.");
      else if (!code) setErr("Network error. Check internet/VPN.");
      else setErr("Something went wrong. Try again.");

      setWeather("");
      setDesc("");
      setTemp("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">🌤️ Weather Report</h1>
        <p className="subtitle">Get real-time weather info about your city!</p>

        <div className="controls">
          <input
            value={city}
            onChange={handleCity}
            type="text"
            className="input"
            placeholder="Enter Your City Name"
            onKeyDown={(e) => e.key === "Enter" && getWeather()}
          />
          <button
            onClick={getWeather}
            className="btn"
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? "Fetching..." : "Get"}
          </button>
        </div>

        {err && <p className="error">{err}</p>}

        <div className="result">
          <h2 className="weather">
            Weather: <span>{weather || "-"}</span>
          </h2>
          <p className="row">
            <span className="label">🌡 Temperature:</span>
            <span className="value">{temp !== "" ? `${temp}°C` : "-"}</span>
          </p>
          <p className="row">
            <span className="label">📌 Description:</span>
            <span className="value">{desc || "-"}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Weather;
