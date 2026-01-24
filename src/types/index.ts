export interface SearchFormData {
  from: string;
  to: string;
  departureAt: string;
  noChangeovers: boolean;
}

// Interface for journey data
export interface Journey {
  departure_station: string;
  arrival_station: string;
  departure_at: string;
  arrival_at: string;
  duration_in_minutes: number;
  changeovers: number;
  fares: {
    price_in_cents: number;
    comfort_class: number;
  }[];
}
