
import { Level, Speciality, Sport, User, Athlete, TranslationStrings } from './types';

export const INITIAL_LEVELS: Level[] = [
  { id: 1, name: 'L1', description: 'First Year' },
  { id: 2, name: 'L2', description: 'Second Year' },
  { id: 3, name: 'L3', description: 'Third Year' }
];

export const INITIAL_SPECIALITIES: Speciality[] = [
  { id: 1, name: 'WDIT', description: 'Web Digital and IT' },
  { id: 2, name: 'HR', description: 'Human Resources' },
  { id: 3, name: 'ACC', description: 'Accountancy' },
  { id: 4, name: 'BAF', description: 'Banking' },
  { id: 5, name: 'LAT', description: 'Logistics and Transport' }
];

export const INITIAL_SPORTS: Sport[] = [
  { id: 1, name: 'Football', description: 'Football sport', individual: false },
  { id: 2, name: 'Basketball', description: 'Basketball sport', individual: false },
  { id: 3, name: 'Tennis', description: 'Tennis sport', individual: false },
  { id: 4, name: 'Swimming', description: 'Swimming', individual: false }
];

export const INITIAL_USERS: User[] = [
  { id: 1, username: 'John Doe', role: 'Administration', language: 'English', password: 'password123', defaultTheme: 'light' },
  { id: 2, username: 'Jane Smith', role: 'Student', language: 'French', password: 'password456', defaultTheme: 'light' },
  { id: 3, username: 'Alice Johnson', role: 'Teacher', language: 'Spanish', password: 'password789', defaultTheme: 'dark' },
  { id: 4, username: 'Bob Brown', role: 'Student', language: 'German', password: 'password321', defaultTheme: 'dark' }
];

export const INITIAL_ATHLETES: Athlete[] = [
  { id: 1, name: 'Michael Jordan', gender: 'Male', age: 30, levelID: 3, specialityID: 1, enrolledsports: [1, 2] },
  { id: 2, name: 'Serena Williams', gender: 'Female', age: 28, levelID: 3, specialityID: 1, enrolledsports: [3] },
  { id: 3, name: 'Usain Bolt', gender: 'Male', age: 32, levelID: 3, specialityID: 1, enrolledsports: [4] },
  { id: 4, name: 'LeBron James', gender: 'Male', age: 35, levelID: 3, specialityID: 1, enrolledsports: [4] },
  { id: 5, name: 'Lionel Messi', gender: 'Male', age: 33, levelID: 3, specialityID: 1, enrolledsports: [1] }
];

export const TRANSLATIONS: Record<'en' | 'fr', TranslationStrings> = {
  en: {
    login: 'Login',
    logout: 'Logout',
    username: 'Username',
    password: 'Password',
    welcome: 'Welcome Back',
    dashboard: 'Dashboard',
    athletes: 'Athletes',
    sports: 'Sports',
    specialities: 'Specialties',
    levels: 'Levels',
    search: 'Search athletes...',
    addAthlete: 'Add Athlete',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save Changes',
    cancel: 'Cancel',
    name: 'Name',
    age: 'Age',
    gender: 'Gender',
    actions: 'Actions',
    totalAthletes: 'Total Athletes',
    enrolledSports: 'Enrolled Sports',
    theme: 'Theme',
    language: 'Language',
    invalidLogin: 'Invalid username or password',
    male: 'Male',
    female: 'Female'
  },
  fr: {
    login: 'Connexion',
    logout: 'Déconnexion',
    username: 'Nom d\'utilisateur',
    password: 'Mot de passe',
    welcome: 'Bienvenue',
    dashboard: 'Tableau de Bord',
    athletes: 'Athlètes',
    sports: 'Sports',
    specialities: 'Spécialités',
    levels: 'Niveaux',
    search: 'Rechercher un athlète...',
    addAthlete: 'Ajouter un Athlète',
    edit: 'Modifier',
    delete: 'Supprimer',
    save: 'Enregistrer',
    cancel: 'Annuler',
    name: 'Nom',
    age: 'Âge',
    gender: 'Sexe',
    actions: 'Actions',
    totalAthletes: 'Total des Athlètes',
    enrolledSports: 'Sports Inscrits',
    theme: 'Thème',
    language: 'Langue',
    invalidLogin: 'Identifiants invalides',
    male: 'Masculin',
    female: 'Féminin'
  }
};
