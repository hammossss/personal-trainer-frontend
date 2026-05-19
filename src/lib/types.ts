// Typer som speglar DTOs frán backend

// Tranare
export interface Trainer {
  id: number;
  name: string;
  specialty: string;
  yearsOfExperience: number;
}

// Klient
export interface Client {
  id: number;
  name: string;
  age: number;
  goal: string;
  trainerId: number;
}

// Pass
export interface Workout {
  id: number;
  date: string;
  description: string;
  durationMinutes: number;
  trainerId: number;
  clientId: number;
}
