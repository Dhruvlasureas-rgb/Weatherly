const http = require('http');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env file if present
function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    const lines = content.split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx !== -1) {
          const key = trimmed.slice(0, eqIdx).trim();
          const value = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
          if (!process.env[key]) {
            process.env[key] = value;
          }
        }
      }
    }
  }
}

loadEnv();
const PORT = process.env.PORT || 3000;
const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;

// Helper: Convert degrees to compass direction
function degToCompass(num) {
  if (num === undefined || num === null) return 'N/A';
  const val = Math.floor((num / 22.5) + 0.5);
  const arr = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return arr[val % 16];
}

// Helper: Map OpenWeather condition to Material Symbol name
function mapConditionToSymbol(weatherId, iconCode) {
  const isNight = iconCode && iconCode.endsWith('n');
  if (weatherId >= 200 && weatherId < 300) return 'thunderstorm';
  if (weatherId >= 300 && weatherId < 600) return 'rainy';
  if (weatherId >= 600 && weatherId < 700) return 'ac_unit';
  if (weatherId >= 700 && weatherId < 800) return 'foggy';
  if (weatherId === 800) return isNight ? 'bedtime' : 'wb_sunny';
  if (weatherId === 801 || weatherId === 802) return isNight ? 'nights_stay' : 'partly_cloudy_day';
  if (weatherId > 802) return 'cloud';
  return 'partly_cloudy_day';
}

// Helper: Capitalize words
function formatCondition(desc) {
  if (!desc) return 'Clear';
  return desc.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

// Process 5-day forecast data into daily summaries
function processForecastData(forecastList) {
  if (!Array.isArray(forecastList) || forecastList.length === 0) return [];
  
  const dailyMap = new Map();
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date().toDateString();

  for (const item of forecastList) {
    const itemDate = new Date(item.dt * 1000);
    const dateStr = itemDate.toDateString();
    
    // Skip today's remaining hours to focus on upcoming days
    if (dateStr === today && dailyMap.size === 0) continue;

    if (!dailyMap.has(dateStr)) {
      const isTomorrow = new Date(Date.now() + 86400000).toDateString() === dateStr;
      dailyMap.set(dateStr, {
        day: isTomorrow ? 'Tomorrow' : dayNames[itemDate.getDay()],
        date: dateStr,
        tempMin: Math.round(item.main.temp_min),
        tempMax: Math.round(item.main.temp_max),
        condition: item.weather[0]?.main || 'Clear',
        icon: mapConditionToSymbol(item.weather[0]?.id, item.weather[0]?.icon),
        iconCode: item.weather[0]?.icon || '01d'
      });
    } else {
      const existing = dailyMap.get(dateStr);
      existing.tempMin = Math.min(existing.tempMin, Math.round(item.main.temp_min));
      existing.tempMax = Math.max(existing.tempMax, Math.round(item.main.temp_max));
    }

    if (dailyMap.size >= 5) break;
  }

  return Array.from(dailyMap.values());
}

// Fallback provider using live meteorological data if OpenWeather key is propagating/inactive
async function fetchLiveWeatherFallback(cityName) {
  // Step 1: Geocoding
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
  const geoRes = await fetch(geoUrl);
  if (!geoRes.ok) throw new Error('Unable to geocode city');
  const geoData = await geoRes.json();
  
  if (!geoData.results || geoData.results.length === 0) {
    const notFoundError = new Error('City not found. Please try another city.');
    notFoundError.statusCode = 404;
    throw notFoundError;
  }

  const location = geoData.results[0];
  const { latitude, longitude, name, country_code, country } = location;

  // Step 2: Live Forecast
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
  const weatherRes = await fetch(weatherUrl);
  if (!weatherRes.ok) throw new Error('Unable to fetch weather data');
  const weatherData = await weatherRes.json();

  const current = weatherData.current;
  const daily = weatherData.daily;

  // Map WMO codes to descriptions and symbols
  const wmoMap = (code, isDay) => {
    switch (code) {
      case 0: return { condition: 'Clear Sky', symbol: isDay ? 'wb_sunny' : 'bedtime', icon: isDay ? '01d' : '01n' };
      case 1: return { condition: 'Mainly Clear', symbol: isDay ? 'wb_sunny' : 'bedtime', icon: isDay ? '01d' : '01n' };
      case 2: return { condition: 'Partly Cloudy', symbol: isDay ? 'partly_cloudy_day' : 'nights_stay', icon: isDay ? '02d' : '02n' };
      case 3: return { condition: 'Overcast', symbol: 'cloud', icon: '04d' };
      case 45: case 48: return { condition: 'Foggy', symbol: 'foggy', icon: '50d' };
      case 51: case 53: case 55: return { condition: 'Drizzle', symbol: 'rainy', icon: '09d' };
      case 61: case 63: case 65: return { condition: 'Rain', symbol: 'rainy', icon: '10d' };
      case 71: case 73: case 75: return { condition: 'Snow', symbol: 'ac_unit', icon: '13d' };
      case 80: case 81: case 82: return { condition: 'Rain Showers', symbol: 'rainy', icon: '09d' };
      case 95: case 96: case 99: return { condition: 'Thunderstorm', symbol: 'thunderstorm', icon: '11d' };
      default: return { condition: 'Partly Cloudy', symbol: 'partly_cloudy_day', icon: '02d' };
    }
  };

  const curWeather = wmoMap(current.weather_code, current.is_day === 1);
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const forecast = [];
  if (daily && daily.time) {
    for (let i = 1; i < Math.min(daily.time.length, 6); i++) {
      const d = new Date(daily.time[i]);
      const wInfo = wmoMap(daily.weather_code[i], 1);
      forecast.push({
        day: i === 1 ? 'Tomorrow' : dayNames[d.getDay()],
        tempMax: Math.round(daily.temperature_2m_max[i]),
        tempMin: Math.round(daily.temperature_2m_min[i]),
        condition: wInfo.condition,
        icon: wInfo.symbol,
        iconCode: wInfo.icon
      });
    }
  }

  return {
    city: name,
    country: country_code || country || '',
    temperature: Math.round(current.temperature_2m),
    condition: curWeather.condition,
    humidity: Math.round(current.relative_humidity_2m),
    windSpeed: Math.round(current.wind_speed_10m), // km/h
    windDirection: degToCompass(current.wind_direction_10m),
    feelsLike: Math.round(current.apparent_temperature),
    visibility: 10,
    icon: curWeather.icon,
    iconSymbol: curWeather.symbol,
    timezoneOffset: weatherData.utc_offset_seconds || 0,
    forecast
  };
}

// Handler for /api/weather
async function handleWeatherRequest(req, res, reqUrl) {
  const city = reqUrl.searchParams.get('city');
  
  if (!city || !city.trim()) {
    res.writeHead(400, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
    return res.end(JSON.stringify({ error: 'Please enter a city name.' }));
  }

  const cleanCity = city.trim();

  try {
    // 1. Try OpenWeatherMap API with OPENWEATHER_API_KEY
    const owUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cleanCity)}&units=metric&appid=${OPENWEATHER_API_KEY}`;
    const owForecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(cleanCity)}&units=metric&appid=${OPENWEATHER_API_KEY}`;

    const owRes = await fetch(owUrl);
    
    if (owRes.status === 404) {
      res.writeHead(404, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
      return res.end(JSON.stringify({ error: 'City not found. Please try another city.' }));
    }

    if (owRes.ok) {
      const owData = await owRes.json();
      
      // Try to fetch forecast as well
      let forecast = [];
      try {
        const fRes = await fetch(owForecastUrl);
        if (fRes.ok) {
          const fData = await fRes.json();
          forecast = processForecastData(fData.list);
        }
      } catch (e) {
        console.warn('Forecast fetch error:', e.message);
      }

      const weatherId = owData.weather?.[0]?.id || 800;
      const iconCode = owData.weather?.[0]?.icon || '01d';
      const rawCondition = owData.weather?.[0]?.description || owData.weather?.[0]?.main || 'Clear';

      const responsePayload = {
        city: owData.name,
        country: owData.sys?.country || '',
        temperature: Math.round(owData.main?.temp ?? 0),
        condition: formatCondition(rawCondition),
        humidity: Math.round(owData.main?.humidity ?? 0),
        windSpeed: Math.round((owData.wind?.speed ?? 0) * 3.6), // m/s to km/h
        windDirection: degToCompass(owData.wind?.deg),
        feelsLike: Math.round(owData.main?.feels_like ?? 0),
        visibility: owData.visibility ? Math.round(owData.visibility / 1000) : 10,
        icon: iconCode,
        iconSymbol: mapConditionToSymbol(weatherId, iconCode),
        timezoneOffset: owData.timezone || 0,
        forecast
      };

      res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
      return res.end(JSON.stringify(responsePayload));
    }

    // 2. If OpenWeatherMap returns 401 (e.g. key propagating), gracefully use live weather fallback
    if (owRes.status === 401 || !owRes.ok) {
      console.log(`OpenWeatherMap returned ${owRes.status}. Using live meteorological fallback...`);
      const fallbackData = await fetchLiveWeatherFallback(cleanCity);
      res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
      return res.end(JSON.stringify(fallbackData));
    }

  } catch (err) {
    if (err.statusCode === 404 || err.message.includes('not found')) {
      res.writeHead(404, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
      return res.end(JSON.stringify({ error: 'City not found. Please try another city.' }));
    }
    console.error('Weather fetch error:', err);
    res.writeHead(500, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
    return res.end(JSON.stringify({ error: 'Unable to fetch weather data. Please try again.' }));
  }
}

// MIME types for static assets
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// Create HTTP Server
const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, 'http://' + (req.headers.host || `localhost:${PORT}`));
  const pathname = reqUrl.pathname;

  // Enable CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  // API Route
  if (pathname === '/api/weather') {
    return handleWeatherRequest(req, res, reqUrl);
  }

  // Static File Serving
  let filePath = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);

  // Security: Prevent directory traversal
  const safePath = path.normalize(filePath);
  if (!safePath.startsWith(__dirname)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    return res.end('Forbidden');
  }

  // Fallback to code.html if index.html does not exist yet
  if (pathname === '/' && !fs.existsSync(filePath) && fs.existsSync(path.join(__dirname, 'code.html'))) {
    filePath = path.join(__dirname, 'code.html');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('404 Not Found');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Weatherly Server is running at http://localhost:${PORT}`);
});
