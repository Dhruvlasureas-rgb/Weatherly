// Weatherly Client Application - Enhanced UI & Autocomplete
document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements - Search & Navigation
  const desktopSearchContainer = document.getElementById('desktopSearchContainer');
  const desktopSearchInput = document.getElementById('searchInput');
  const desktopSearchBtn = document.getElementById('searchBtn');
  const desktopSuggestionsList = document.getElementById('desktopSuggestions');

  const mobileSearchContainer = document.getElementById('mobileSearchContainer');
  const mobileSearchInput = document.getElementById('mobileSearchInput');
  const mobileSearchBtn = document.getElementById('mobileSearchBtn');
  const mobileSearchToggle = document.getElementById('mobileSearchToggle');
  const mobileSuggestionsList = document.getElementById('mobileSuggestions');

  // Weather Data Display Elements
  const cityNameEl = document.getElementById('cityName');
  const weatherTimeEl = document.getElementById('weatherTime');
  const tempValueEl = document.getElementById('tempValue');
  const weatherConditionEl = document.getElementById('weatherCondition');
  const weatherIllustrationEl = document.getElementById('weatherIllustration');
  
  // Details Elements
  const humidityValueEl = document.getElementById('humidityValue');
  const humidityBarEl = document.getElementById('humidityBar');
  const windSpeedValueEl = document.getElementById('windSpeedValue');
  const windDirValueEl = document.getElementById('windDirValue');
  const feelsLikeValueEl = document.getElementById('feelsLikeValue');
  const feelsLikeDescEl = document.getElementById('feelsLikeDesc');
  const visibilityValueEl = document.getElementById('visibilityValue');
  const visibilityDescEl = document.getElementById('visibilityDesc');

  // Forecast Container
  const forecastListEl = document.getElementById('forecastList');

  // Status & Feedback Elements
  const loadingOverlayEl = document.getElementById('loadingOverlay');
  const errorToastEl = document.getElementById('errorToast');
  const errorMessageEl = document.getElementById('errorMessage');
  const mainWeatherCardEl = document.getElementById('mainWeatherCard');
  const weatherDetailsGridEl = document.getElementById('weatherDetailsGrid');

  let errorTimeout = null;
  let activeSuggestionIndex = -1;
  let currentSuggestions = [];

  // Curated list of popular world and Indian cities
  const CITIES_DATABASE = [
    // Top Indian Cities & Regions
    { name: "Pune", region: "Maharashtra", country: "India" },
    { name: "Mumbai", region: "Maharashtra", country: "India" },
    { name: "Delhi", region: "National Capital", country: "India" },
    { name: "Bengaluru", region: "Karnataka", country: "India" },
    { name: "Hyderabad", region: "Telangana", country: "India" },
    { name: "Chennai", region: "Tamil Nadu", country: "India" },
    { name: "Kolkata", region: "West Bengal", country: "India" },
    { name: "Ahmedabad", region: "Gujarat", country: "India" },
    { name: "Jaipur", region: "Rajasthan", country: "India" },
    { name: "Surat", region: "Gujarat", country: "India" },
    { name: "Lucknow", region: "Uttar Pradesh", country: "India" },
    { name: "Kanpur", region: "Uttar Pradesh", country: "India" },
    { name: "Nagpur", region: "Maharashtra", country: "India" },
    { name: "Indore", region: "Madhya Pradesh", country: "India" },
    { name: "Thane", region: "Maharashtra", country: "India" },
    { name: "Bhopal", region: "Madhya Pradesh", country: "India" },
    { name: "Visakhapatnam", region: "Andhra Pradesh", country: "India" },
    { name: "Patna", region: "Bihar", country: "India" },
    { name: "Vadodara", region: "Gujarat", country: "India" },
    { name: "Ghaziabad", region: "Uttar Pradesh", country: "India" },
    { name: "Ludhiana", region: "Punjab", country: "India" },
    { name: "Agra", region: "Uttar Pradesh", country: "India" },
    { name: "Nashik", region: "Maharashtra", country: "India" },
    { name: "Faridabad", region: "Haryana", country: "India" },
    { name: "Meerut", region: "Uttar Pradesh", country: "India" },
    { name: "Rajkot", region: "Gujarat", country: "India" },
    { name: "Varanasi", region: "Uttar Pradesh", country: "India" },
    { name: "Srinagar", region: "Jammu and Kashmir", country: "India" },
    { name: "Aurangabad", region: "Maharashtra", country: "India" },
    { name: "Dhanbad", region: "Jharkhand", country: "India" },
    { name: "Amritsar", region: "Punjab", country: "India" },
    { name: "Navi Mumbai", region: "Maharashtra", country: "India" },
    { name: "Prayagraj", region: "Uttar Pradesh", country: "India" },
    { name: "Ranchi", region: "Jharkhand", country: "India" },
    { name: "Howrah", region: "West Bengal", country: "India" },
    { name: "Coimbatore", region: "Tamil Nadu", country: "India" },
    { name: "Jabalpur", region: "Madhya Pradesh", country: "India" },
    { name: "Gwalior", region: "Madhya Pradesh", country: "India" },
    { name: "Vijayawada", region: "Andhra Pradesh", country: "India" },
    { name: "Jodhpur", region: "Rajasthan", country: "India" },
    { name: "Madurai", region: "Tamil Nadu", country: "India" },
    { name: "Raipur", region: "Chhattisgarh", country: "India" },
    { name: "Kota", region: "Rajasthan", country: "India" },
    { name: "Chandigarh", region: "Union Territory", country: "India" },
    { name: "Guwahati", region: "Assam", country: "India" },
    { name: "Solapur", region: "Maharashtra", country: "India" },
    { name: "Hubli", region: "Karnataka", country: "India" },
    { name: "Mysore", region: "Karnataka", country: "India" },
    { name: "Tiruchirappalli", region: "Tamil Nadu", country: "India" },
    { name: "Gurugram", region: "Haryana", country: "India" },
    { name: "Noida", region: "Uttar Pradesh", country: "India" },
    { name: "Jalandhar", region: "Punjab", country: "India" },
    { name: "Bhubaneswar", region: "Odisha", country: "India" },
    { name: "Salem", region: "Tamil Nadu", country: "India" },
    { name: "Warangal", region: "Telangana", country: "India" },
    { name: "Kochi", region: "Kerala", country: "India" },
    { name: "Thiruvananthapuram", region: "Kerala", country: "India" },
    { name: "Kozhikode", region: "Kerala", country: "India" },
    { name: "Dehradun", region: "Uttarakhand", country: "India" },
    { name: "Shimla", region: "Himachal Pradesh", country: "India" },
    { name: "Panaji", region: "Goa", country: "India" },
    { name: "Kolhapur", region: "Maharashtra", country: "India" },
    { name: "Pondicherry", region: "Union Territory", country: "India" },
    { name: "Udaipur", region: "Rajasthan", country: "India" },
    { name: "Mangalore", region: "Karnataka", country: "India" },
    { name: "Gangtok", region: "Sikkim", country: "India" },

    // Global Major Metropolises & Capitals
    { name: "London", region: "England", country: "United Kingdom" },
    { name: "New York", region: "New York", country: "United States" },
    { name: "Tokyo", region: "Kanto", country: "Japan" },
    { name: "Paris", region: "Ile-de-France", country: "France" },
    { name: "Dubai", region: "Dubai", country: "United Arab Emirates" },
    { name: "Singapore", region: "Central Region", country: "Singapore" },
    { name: "Sydney", region: "New South Wales", country: "Australia" },
    { name: "Los Angeles", region: "California", country: "United States" },
    { name: "Toronto", region: "Ontario", country: "Canada" },
    { name: "Berlin", region: "Berlin", country: "Germany" },
    { name: "Rome", region: "Lazio", country: "Italy" },
    { name: "Madrid", region: "Madrid", country: "Spain" },
    { name: "Chicago", region: "Illinois", country: "United States" },
    { name: "San Francisco", region: "California", country: "United States" },
    { name: "Seoul", region: "Gyeonggi", country: "South Korea" },
    { name: "Bangkok", region: "Central", country: "Thailand" },
    { name: "Amsterdam", region: "North Holland", country: "Netherlands" },
    { name: "Hong Kong", region: "Special Administrative Region", country: "Hong Kong" },
    { name: "Barcelona", region: "Catalonia", country: "Spain" },
    { name: "Istanbul", region: "Marmara", country: "Turkey" },
    { name: "Moscow", region: "Central", country: "Russia" },
    { name: "Cairo", region: "Cairo Governorate", country: "Egypt" },
    { name: "Rio de Janeiro", region: "Rio de Janeiro", country: "Brazil" },
    { name: "Buenos Aires", region: "Federal District", country: "Argentina" },
    { name: "Cape Town", region: "Western Cape", country: "South Africa" },
    { name: "Zurich", region: "Zurich", country: "Switzerland" },
    { name: "Vienna", region: "Vienna", country: "Austria" },
    { name: "Stockholm", region: "Stockholm", country: "Sweden" },
    { name: "Oslo", region: "Oslo", country: "Norway" },
    { name: "Copenhagen", region: "Hovedstaden", country: "Denmark" },
    { name: "Dublin", region: "Leinster", country: "Ireland" },
    { name: "Auckland", region: "Auckland", country: "New Zealand" },
    { name: "Vancouver", region: "British Columbia", country: "Canada" },
    { name: "Miami", region: "Florida", country: "United States" },
    { name: "Seattle", region: "Washington", country: "United States" },
    { name: "Boston", region: "Massachusetts", country: "United States" },
    { name: "Milan", region: "Lombardy", country: "Italy" },
    { name: "Munich", region: "Bavaria", country: "Germany" },
    { name: "Frankfurt", region: "Hesse", country: "Germany" },
    { name: "Geneva", region: "Geneva", country: "Switzerland" },
    { name: "Brussels", region: "Brussels-Capital", country: "Belgium" },
    { name: "Prague", region: "Prague", country: "Czechia" },
    { name: "Warsaw", region: "Mazovia", country: "Poland" },
    { name: "Lisbon", region: "Lisbon", country: "Portugal" },
    { name: "Athens", region: "Attica", country: "Greece" },
    { name: "Helsinki", region: "Uusimaa", country: "Finland" },
    { name: "Doha", region: "Ad Dawhah", country: "Qatar" },
    { name: "Abu Dhabi", region: "Abu Dhabi", country: "United Arab Emirates" },
    { name: "Riyadh", region: "Riyadh Province", country: "Saudi Arabia" },
    { name: "Kuala Lumpur", region: "Federal Territory", country: "Malaysia" },
    { name: "Jakarta", region: "Jakarta", country: "Indonesia" },
    { name: "Manila", region: "Metro Manila", country: "Philippines" },
    { name: "Mexico City", region: "Federal District", country: "Mexico" },
    { name: "Santiago", region: "Santiago Metropolitan", country: "Chile" },
    { name: "Lima", region: "Lima Province", country: "Peru" },
    { name: "Bogota", region: "Cundinamarca", country: "Colombia" },
    { name: "Melbourne", region: "Victoria", country: "Australia" },
    { name: "Brisbane", region: "Queensland", country: "Australia" },
    { name: "Montreal", region: "Quebec", country: "Canada" },
    { name: "Edinburgh", region: "Scotland", country: "United Kingdom" },
    { name: "Manchester", region: "England", country: "United Kingdom" }
  ];

  // Search filter function with intelligent multi-tier relevance ranking
  function getCitySuggestions(query) {
    if (!query || query.trim().length < 1) return [];
    const q = query.trim().toLowerCase();
    
    const nameStarts = [];
    const nameContains = [];
    const regionOrCountryStarts = [];
    const otherMatches = [];

    for (const city of CITIES_DATABASE) {
      const cityNameLower = city.name.toLowerCase();
      const regionLower = (city.region || '').toLowerCase();
      const countryLower = city.country.toLowerCase();

      if (cityNameLower.startsWith(q)) {
        nameStarts.push(city);
      } else if (cityNameLower.includes(q)) {
        nameContains.push(city);
      } else if (regionLower.startsWith(q) || countryLower.startsWith(q)) {
        regionOrCountryStarts.push(city);
      } else if (regionLower.includes(q) || countryLower.includes(q)) {
        otherMatches.push(city);
      }
    }

    return [...nameStarts, ...nameContains, ...regionOrCountryStarts, ...otherMatches].slice(0, 6);
  }

  // Format current local time for display
  function formatLocalTime(timezoneOffsetSeconds = 0) {
    const now = new Date();
    const utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
    const targetDate = new Date(utcMs + (timezoneOffsetSeconds * 1000));
    
    const hours = targetDate.getHours();
    const minutes = targetDate.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;

    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    const dayName = days[targetDate.getDay()];
    const monthName = months[targetDate.getMonth()];
    const dateNum = targetDate.getDate();

    return `${dayName}, ${monthName} ${dateNum} • ${formattedHours}:${minutes} ${ampm}`;
  }

  // Show Toast Error Message with Smooth Slide-in
  function showError(message) {
    if (errorTimeout) clearTimeout(errorTimeout);
    if (errorMessageEl) errorMessageEl.textContent = message;
    if (errorToastEl) {
      errorToastEl.classList.remove('opacity-0', 'pointer-events-none', '-translate-y-4', 'scale-95');
      errorToastEl.classList.add('opacity-100', 'translate-y-0', 'scale-100');
      
      errorTimeout = setTimeout(() => {
        errorToastEl.classList.remove('opacity-100', 'translate-y-0', 'scale-100');
        errorToastEl.classList.add('opacity-0', 'pointer-events-none', '-translate-y-4', 'scale-95');
      }, 4000);
    }
  }

  // Show / Hide Loading State
  function setLoading(isLoading) {
    if (!loadingOverlayEl) return;
    if (isLoading) {
      loadingOverlayEl.classList.remove('opacity-0', 'pointer-events-none');
      loadingOverlayEl.classList.add('opacity-100');
    } else {
      loadingOverlayEl.classList.remove('opacity-100');
      loadingOverlayEl.classList.add('opacity-0', 'pointer-events-none');
    }
  }

  // Render Autocomplete Suggestions in Dropdown
  function renderSuggestions(suggestions, container, inputElement) {
    if (!container) return;
    currentSuggestions = suggestions;
    activeSuggestionIndex = -1;

    if (suggestions.length === 0) {
      container.innerHTML = '';
      container.classList.add('hidden');
      return;
    }

    container.innerHTML = suggestions.map((city, idx) => `
      <li data-index="${idx}" class="suggestion-item px-4 py-2.5 flex items-center justify-between cursor-pointer transition-all duration-150 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 rounded-xl group mx-1">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
            <span class="material-symbols-outlined text-base">location_city</span>
          </div>
          <div>
            <div class="font-medium text-sm text-on-surface group-hover:text-primary transition-colors">${city.name}</div>
            <div class="text-xs text-on-surface-variant">${city.region ? city.region + ', ' : ''}${city.country}</div>
          </div>
        </div>
        <span class="material-symbols-outlined text-sm text-on-surface-variant opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-primary">arrow_forward</span>
      </li>
    `).join('');

    container.classList.remove('hidden');

    // Attach click listeners to suggestion items
    const items = container.querySelectorAll('.suggestion-item');
    items.forEach((item) => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = parseInt(item.getAttribute('data-index'), 10);
        const selected = currentSuggestions[index];
        if (selected) {
          inputElement.value = selected.name;
          hideAllSuggestions();
          fetchWeather(selected.name);
        }
      });
    });
  }

  // Update highlighted suggestion for keyboard navigation
  function updateHighlightedSuggestion(container) {
    if (!container) return;
    const items = container.querySelectorAll('.suggestion-item');
    items.forEach((item, idx) => {
      if (idx === activeSuggestionIndex) {
        item.classList.add('bg-indigo-50/90', 'dark:bg-indigo-950/60', 'ring-1', 'ring-primary/30');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('bg-indigo-50/90', 'dark:bg-indigo-950/60', 'ring-1', 'ring-primary/30');
      }
    });
  }

  // Hide all autocomplete suggestions
  function hideAllSuggestions() {
    if (desktopSuggestionsList) {
      desktopSuggestionsList.classList.add('hidden');
      desktopSuggestionsList.innerHTML = '';
    }
    if (mobileSuggestionsList) {
      mobileSuggestionsList.classList.add('hidden');
      mobileSuggestionsList.innerHTML = '';
    }
    activeSuggestionIndex = -1;
    currentSuggestions = [];
  }

  // Setup Autocomplete on an Input Element
  function setupAutocomplete(inputEl, suggestionsContainer) {
    if (!inputEl || !suggestionsContainer) return;

    inputEl.addEventListener('input', (e) => {
      const query = e.target.value;
      if (query.trim().length >= 1) {
        const matches = getCitySuggestions(query);
        renderSuggestions(matches, suggestionsContainer, inputEl);
      } else {
        hideAllSuggestions();
      }
    });

    inputEl.addEventListener('keydown', (e) => {
      if (suggestionsContainer.classList.contains('hidden') || currentSuggestions.length === 0) {
        if (e.key === 'Enter') {
          e.preventDefault();
          fetchWeather(inputEl.value);
        }
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeSuggestionIndex = (activeSuggestionIndex + 1) % currentSuggestions.length;
        updateHighlightedSuggestion(suggestionsContainer);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeSuggestionIndex = (activeSuggestionIndex - 1 + currentSuggestions.length) % currentSuggestions.length;
        updateHighlightedSuggestion(suggestionsContainer);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (activeSuggestionIndex >= 0 && activeSuggestionIndex < currentSuggestions.length) {
          const chosen = currentSuggestions[activeSuggestionIndex];
          inputEl.value = chosen.name;
          hideAllSuggestions();
          fetchWeather(chosen.name);
        } else {
          hideAllSuggestions();
          fetchWeather(inputEl.value);
        }
      } else if (e.key === 'Escape') {
        hideAllSuggestions();
      }
    });

    inputEl.addEventListener('focus', () => {
      if (inputEl.value.trim().length >= 1) {
        const matches = getCitySuggestions(inputEl.value);
        renderSuggestions(matches, suggestionsContainer, inputEl);
      }
    });
  }

  // Initialize Autocomplete for Desktop & Mobile
  setupAutocomplete(desktopSearchInput, desktopSuggestionsList);
  setupAutocomplete(mobileSearchInput, mobileSuggestionsList);

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    const isInsideDesktop = desktopSearchContainer && desktopSearchContainer.contains(e.target);
    const isInsideMobile = mobileSearchContainer && mobileSearchContainer.contains(e.target);
    if (!isInsideDesktop && !isInsideMobile) {
      hideAllSuggestions();
    }
  });

  // Update Weather UI with Data
  function updateWeatherUI(data) {
    // City & Country
    if (cityNameEl) {
      cityNameEl.textContent = data.country ? `${data.city}, ${data.country}` : data.city;
    }

    // Time
    if (weatherTimeEl) {
      weatherTimeEl.textContent = formatLocalTime(data.timezoneOffset);
    }

    // Temperature
    if (tempValueEl) {
      tempValueEl.textContent = `${data.temperature}°`;
    }

    // Condition
    if (weatherConditionEl) {
      weatherConditionEl.innerHTML = `
        <span class="material-symbols-outlined text-secondary text-2xl" style="font-variation-settings: 'FILL' 1;">
          ${data.iconSymbol || 'partly_cloudy_day'}
        </span>
        <span class="font-medium tracking-tight">${data.condition}</span>
      `;
    }

    // Humidity
    if (humidityValueEl) {
      humidityValueEl.textContent = `${data.humidity}%`;
    }
    if (humidityBarEl) {
      humidityBarEl.style.width = `${Math.min(Math.max(data.humidity, 0), 100)}%`;
    }

    // Wind Speed & Direction
    if (windSpeedValueEl) {
      windSpeedValueEl.innerHTML = `${data.windSpeed} <span class="text-sm font-normal text-on-surface-variant">km/h</span>`;
    }
    if (windDirValueEl) {
      windDirValueEl.textContent = data.windDirection || 'N/A';
    }

    // Feels Like
    if (feelsLikeValueEl) {
      feelsLikeValueEl.textContent = `${data.feelsLike}°`;
    }
    if (feelsLikeDescEl) {
      const diff = data.feelsLike - data.temperature;
      if (diff <= -2) {
        feelsLikeDescEl.textContent = 'Noticeably cooler than actual';
      } else if (diff >= 2) {
        feelsLikeDescEl.textContent = 'Humidity makes it feel warmer';
      } else {
        feelsLikeDescEl.textContent = 'Similar to actual temperature';
      }
    }

    // Visibility
    if (visibilityValueEl) {
      visibilityValueEl.innerHTML = `${data.visibility} <span class="text-sm font-normal text-on-surface-variant">km</span>`;
    }
    if (visibilityDescEl) {
      if (data.visibility >= 10) {
        visibilityDescEl.textContent = 'Clear visual distance';
      } else if (data.visibility >= 5) {
        visibilityDescEl.textContent = 'Moderate visibility';
      } else {
        visibilityDescEl.textContent = 'Reduced visibility';
      }
    }

    // 5-Day Forecast
    if (forecastListEl && Array.isArray(data.forecast) && data.forecast.length > 0) {
      forecastListEl.innerHTML = data.forecast.map((item, index) => `
        <div class="flex items-center justify-between py-3 border-b border-surface-variant/40 last:border-0 transition-all duration-200 hover:bg-surface-container-low/60 rounded-xl px-3 -mx-2 group">
          <span class="font-medium text-sm text-on-surface w-24">${item.day}</span>
          <div class="flex items-center justify-center flex-1" title="${item.condition}">
            <div class="w-8 h-8 rounded-lg bg-surface-container/60 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
              <span class="material-symbols-outlined text-lg" style="font-variation-settings: 'FILL' 1;">
                ${item.icon || 'partly_cloudy_day'}
              </span>
            </div>
          </div>
          <div class="flex items-center gap-2.5 w-24 justify-end">
            <span class="text-sm text-on-surface font-semibold">${item.tempMax}°</span>
            <span class="text-xs text-on-surface-variant font-medium opacity-80">${item.tempMin}°</span>
          </div>
        </div>
      `).join('');
    }

    // Subtle smooth refresh transition on main card
    if (mainWeatherCardEl) {
      mainWeatherCardEl.classList.remove('opacity-90', 'scale-[0.995]');
      mainWeatherCardEl.classList.add('opacity-100', 'scale-100');
    }
  }

  // Fetch Weather Data from Backend API
  async function fetchWeather(city) {
    if (!city || !city.trim()) {
      showError('Please enter a city name.');
      return;
    }

    const query = city.trim();
    hideAllSuggestions();
    setLoading(true);

    if (mainWeatherCardEl) {
      mainWeatherCardEl.classList.add('opacity-90', 'scale-[0.995]');
    }

    try {
      const response = await fetch(`/api/weather?city=${encodeURIComponent(query)}`);
      const data = await response.json();

      if (!response.ok) {
        showError(data.error || 'Unable to fetch weather data. Please try again.');
        return;
      }

      updateWeatherUI(data);

      // Sync input fields with clean search query
      if (desktopSearchInput) desktopSearchInput.value = '';
      if (mobileSearchInput) mobileSearchInput.value = '';
      
      // Close mobile search container if open
      if (mobileSearchContainer && !mobileSearchContainer.classList.contains('hidden')) {
        mobileSearchContainer.classList.add('hidden');
      }

    } catch (err) {
      console.error('Fetch error:', err);
      showError('Unable to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  // Event Listeners for Search Buttons
  if (desktopSearchBtn && desktopSearchInput) {
    desktopSearchBtn.addEventListener('click', () => {
      fetchWeather(desktopSearchInput.value);
    });
  }

  if (mobileSearchBtn && mobileSearchInput) {
    mobileSearchBtn.addEventListener('click', () => {
      fetchWeather(mobileSearchInput.value);
    });
  }

  // Toggle Mobile Search Bar
  if (mobileSearchToggle && mobileSearchContainer) {
    mobileSearchToggle.addEventListener('click', () => {
      mobileSearchContainer.classList.toggle('hidden');
      if (!mobileSearchContainer.classList.contains('hidden') && mobileSearchInput) {
        mobileSearchInput.focus();
      }
    });
  }

  // Load Initial Default City (Pune)
  fetchWeather('Pune');
});
