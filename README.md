# Vue Weather App

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Dependencies](#dependencies)
- [Quick Start](#quick-start)
- [Configuration](#configuration)

## Overview
A modern, responsive weather application that provides real-time weather information and forecasts for cities worldwide. This Vue.js application features an intuitive interface for checking current weather conditions, hourly forecasts, and 5-day predictions, with the ability to save favorite locations for quick access.

**Core Concept:** Provide users with comprehensive, accurate weather data in a visually appealing and easy-to-navigate interface, empowering them to make informed decisions based on current and forecasted weather conditions anywhere in the world.

<p align="center">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 10px;">
    <img src="./vue-weather-app-dlfgs2.jpeg" alt="City Weather Info" width="45%">
    <img src="./vue-weather-app-dlfgs1.jpeg" alt="Home" width="45%">
  </div>
</p>

## Features

- **City Weather Overview**: Display current weather conditions including temperature, "feels like" temperature, weather description, and humidity for any city worldwide
- **Hourly Forecast**: 24-hour weather forecast with 3-hour intervals showing temperature, conditions, and weather icons
- **5-Day Forecast**: Extended weather predictions showing daily highs and lows with visual temperature indicators
- **City Management**: Save favorite cities to local storage for quick access and easy removal
- **Geolocation Search**: Search for cities worldwide using Mapbox Geocoding API
- **Responsive Design**: Modern UI built with Tailwind CSS that works seamlessly across desktop and mobile devices
- **Real-time Updates**: Fresh weather data from OpenWeather API with current conditions
- **Weather Visualization**: Visual representation of temperature ranges and weather conditions with intuitive icons

## Dependencies

### Frontend
- **Vue.js 3** - Progressive JavaScript framework for building user interfaces
- **TypeScript** - Type-safe JavaScript for better development experience
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Axios** - Promise-based HTTP client for API requests
- **Vue Router** - Official router for Vue.js applications
- **uid** - Simple library for generating unique IDs

### Backend/API Services
- **OpenWeather API** - Weather data provider for current conditions and forecasts
- **Mapbox Geocoding API** - Location search and geocoding services

## Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- API keys from [OpenWeather](https://openweathermap.org/api) and [Mapbox](https://www.mapbox.com/)
- Modern web browser with JavaScript enabled

### Installation and Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vue-weather-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (see Configuration section below)

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Development server will typically run on `http://localhost:5173`
   - Open your browser and navigate to the provided local URL

## Configuration

### Environment Variables
Create a `.env` file in the project root directory with the following variables:

```env
# OpenWeather API Configuration
VITE_WEATHER_API_KEY=your_openweather_api_key_here

# Mapbox API Configuration
VITE_MAPBOX_API_KEY=your_mapbox_api_key_here

# Application Configuration
VITE_APP_TITLE=Vue Weather App
```

### API Setup Instructions

#### OpenWeather API
1. Sign up for a free account at [OpenWeather](https://openweathermap.org/)
2. Navigate to your API keys section
3. Generate a new API key (free tier includes Current Weather and 5-day/3-hour forecast)
4. Copy the API key and add it to your `.env` file as `VITE_WEATHER_API_KEY`

#### Mapbox API
1. Create a free account at [Mapbox](https://www.mapbox.com/)
2. Go to your account's access tokens page
3. Generate a new public token
4. Copy the token and add it to your `.env` file as `VITE_MAPBOX_API_KEY`

### Build for Production
```bash
# Create production build
npm run build

# Preview production build locally
npm run preview

# Deploy the dist/ folder to your hosting service
```

### Frontend Environment Variables
Create a `.env` file in the `frontend` directory with:

```env
# Socket.io Server URL
VITE_SOCKET_URL=http://localhost:5000
```

For production deployment, update these URLs to point to your production server.

---

**Developed by muhammadderic**  
[My GitHub Profile](https://github.com/muhammadderic)