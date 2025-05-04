export interface WeatherData {
  current: {
    dt: number;
    temp: number;
    feels_like: number;
    weather: Array<{
      description: string;
      icon: string;
    }>;
  };
  list?: Array<{
    dt: number;
    main: {
      temp: number;
      feels_like: number;
      temp_min: number;
      temp_max: number;
    };
    weather: Array<{
      description: string;
      icon: string;
    }>;
    dt_txt: string;
  }>;
  city?: {
    timezone: number;
  };
}

export interface ForecastItem {
  dt: number;
  currentTime: number;
  temp: number;
  weather: Array<{
    description: string;
    icon: string;
  }>;
  temp_min?: number;
  temp_max?: number;
  isDailyForecast?: boolean;
}