interface CityCoords {
  lat: number;
  lng: number;
}

export interface SavedCity {
  id: string;
  state: string;
  city: string;
  coords: CityCoords;
  weather?: any;
}