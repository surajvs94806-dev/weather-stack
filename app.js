// Replace this with your actual Weatherstack API key locally.
// For security, do NOT commit real keys to shared repos.
const WEATHERSTACK_API_KEY = "YOUR_WEATHERSTACK_API_KEY_HERE";

const form = document.getElementById("weather-form");
const messageEl = document.getElementById("message");
const weatherEl = document.getElementById("weather-result");
const loginBtn = document.getElementById("login-btn");
const signupBtn = document.getElementById("signup-btn");

function setMessage(text, type = "") {
  messageEl.textContent = text;
  messageEl.classList.remove("error", "success");
  if (type) {
    messageEl.classList.add(type);
  }
}

loginBtn.addEventListener("click", () => {
  const modeRadio = form.elements["mode"];
  for (const r of modeRadio) {
    if (r.value === "login") r.checked = true;
  }
  setMessage("Login mode selected.", "success");
});

signupBtn.addEventListener("click", () => {
  const modeRadio = form.elements["mode"];
  for (const r of modeRadio) {
    if (r.value === "signup") r.checked = true;
  }
  setMessage("Signup mode selected.", "success");
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  weatherEl.textContent = "";

  const username = form.username.value.trim();
  const password = form.password.value.trim();
  const city = form.city.value.trim();
  const mode = form.mode.value;

  if (!username || !password || !city) {
    setMessage("Please fill in username, password, and city.", "error");
    return;
  }

  if (!WEATHERSTACK_API_KEY || WEATHERSTACK_API_KEY === "YOUR_WEATHERSTACK_API_KEY_HERE") {
    setMessage("Configure your Weatherstack API key in app.js.", "error");
    return;
  }

  setMessage(`Performing ${mode} and fetching weather...`, "success");

  try {
    const url = `http://api.weatherstack.com/current?access_key=${encodeURIComponent(
      WEATHERSTACK_API_KEY
    )}&query=${encodeURIComponent(city)}`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok || data.error) {
      const errMsg = data.error?.info || "Unable to fetch weather data.";
      setMessage(errMsg, "error");
      return;
    }

    const { location, current } = data;
    weatherEl.innerHTML = `
      <div>
        <strong>${location.name}, ${location.region}, ${location.country}</strong><br>
        Temperature: ${current.temperature}°C, feels like ${current.feelslike}°C<br>
        Condition: ${current.weather_descriptions.join(", ")}<br>
        Humidity: ${current.humidity}% | Wind: ${current.wind_speed} km/h
      </div>
    `;

    setMessage(`${mode.charAt(0).toUpperCase() + mode.slice(1)} successful. Weather loaded.`, "success");
  } catch (error) {
    console.error(error);
    setMessage("Network error while contacting Weatherstack.", "error");
  }
});

