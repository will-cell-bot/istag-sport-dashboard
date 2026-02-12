
export interface Level {
  id: number;
  name: string;
  description: string;
}

export interface Speciality {
  id: number;
  name: string;
  description: string;
}

export interface Sport {
  id: number;
  name: string;
  description: string;
  individual: boolean;
}

export interface User {
  id: number;
  username: string;
  role: string;
  language: 'English' | 'French' | string;
  password: string;
  defaultTheme: 'light' | 'dark';
}

export interface Athlete {
  id: number;
  name: string;
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  levelID: number;
  specialityID: number;
  enrolledsports: number[];
}

export type Language = 'en' | 'fr';
export type Theme = 'light' | 'dark';

export interface TranslationStrings {
  login: string;
  logout: string;
  username: string;
  password: string;
  welcome: string;
  dashboard: string;
  athletes: string;
  sports: string;
  specialities: string;
  levels: string;
  search: string;
  addAthlete: string;
  edit: string;
  delete: string;
  save: string;
  cancel: string;
  name: string;
  age: string;
  gender: string;
  actions: string;
  totalAthletes: string;
  enrolledSports: string;
  theme: string;
  language: string;
  invalidLogin: string;
  male: string;
  female: string;
}
