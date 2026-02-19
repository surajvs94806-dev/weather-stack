# Weatherstack Glassmorphic Demo

Simple Weatherstack demo with a glassmorphic login-style page.

## Setup

1. **Add your Weatherstack API key**

   Edit `app.js` and replace:

   ```js
   const WEATHERSTACK_API_KEY = "YOUR_WEATHERSTACK_API_KEY_HERE";
   ```

   with your own key. Do **not** commit real keys to any shared repository.

2. **Install a simple static server (optional)**

   ```bash
   npm install
   ```

3. **Run**

   ```bash
   npm run start
   ```

   Then open the shown URL (usually `http://localhost:3000` or similar) in your browser.

## Usage

- Fill in **username**, **password**.
- Choose **Login** or **Signup** (radio buttons or the small Login/Signup buttons).
- Enter a **City** name.
- Click **Submit** to fetch current weather from Weatherstack.

