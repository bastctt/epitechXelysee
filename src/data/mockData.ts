export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string;
  socialSecurityNumber: string;
  address: string;
  city: string;
  postalCode: string;
  avatar?: string;
  hasChildren: boolean;
  age: number;
}

export interface Vaccine {
  id: string;
  name: string;
  disease: string;
  description: string;
  ageGroups: string[];
  frequency: string;
  priority: 'high' | 'medium' | 'low';
}

export interface VaccinationRecord {
  id: string;
  vaccineId: string;
  vaccineName: string;
  date: string;
  location: string;
  nextDose?: string;
  isUpToDate: boolean;
}

export interface VaccinationRecommendation {
  id: string;
  vaccine: Vaccine;
  reason: string;
  urgency: 'urgent' | 'recommended' | 'optional';
  dueDate?: string;
}

export interface VaccinationCenter {
  id: string;
  name: string;
  address: string;
  city: string;
  postalCode: string;
  type: 'Public' | 'Pharmacie' | 'Hôpital' | 'Privé' | 'Centre Éphémère';
  wait: string;
  stock: 'Disponible' | 'Limité' | 'Rupture';
  distance: string;
  vaccines: string[];
  openingHours: string;
  phone: string;
  hasAppointment: boolean;
  vaccinePrice?: number;
  nextAvailability?: string;
}

// Mock User Data
export const mockUser: User = {
  id: '1',
  firstName: 'Jean',
  lastName: 'Dupont',
  email: 'jean.dupont@france.fr',
  birthDate: '1982-05-14',
  socialSecurityNumber: '1 82 05 75 042 042 12',
  address: '12 Rue de la Convention',
  city: 'Paris',
  postalCode: '75015',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  hasChildren: true,
  age: 43
};

// Available Vaccines
export const vaccines: Vaccine[] = [
  {
    id: 'flu',
    name: 'Vaccin Grippe Saisonnière',
    disease: 'Grippe',
    description: 'Protection contre les souches grippales de la saison',
    ageGroups: ['65+', 'Professionnels de santé', 'Personnes à risque'],
    frequency: 'Annuel',
    priority: 'high'
  },
  {
    id: 'tetanus',
    name: 'Tétanos',
    disease: 'Tétanos',
    description: 'Protection contre le tétanos',
    ageGroups: ['Tous'],
    frequency: 'Tous les 10 ans',
    priority: 'medium'
  },
  {
    id: 'pneumococcal',
    name: 'Pneumocoque',
    disease: 'Infections pneumococciques',
    description: 'Recommandé pour les personnes âgées et à risque',
    ageGroups: ['65+', 'Personnes à risque'],
    frequency: 'Unique ou rappel',
    priority: 'medium'
  }
];

// User's Vaccination History
export const vaccinationRecords: VaccinationRecord[] = [
  {
    id: '1',
    vaccineId: 'flu',
    vaccineName: 'Vaccin Grippe Saisonnière 2024',
    date: '2024-10-15',
    location: 'Pharmacie des Lilas, Paris 15e',
    nextDose: '2025-10-15',
    isUpToDate: true
  },
  {
    id: '3',
    vaccineId: 'tetanus',
    vaccineName: 'DTP (Diphtérie-Tétanos-Polio)',
    date: '2020-03-10',
    location: 'Cabinet Dr. Martin, Paris 15e',
    nextDose: '2030-03-10',
    isUpToDate: true
  }
];

// Personalized Recommendations
export const getRecommendations = (user: User): VaccinationRecommendation[] => {
  const recommendations: VaccinationRecommendation[] = [];

  // Grippe - recommandé pour 40+ ans
  if (user.age >= 40) {
    const fluRecord = vaccinationRecords.find(r => r.vaccineId === 'flu');
    if (!fluRecord || !fluRecord.isUpToDate) {
      recommendations.push({
        id: 'rec-flu',
        vaccine: vaccines.find(v => v.id === 'flu')!,
        reason: 'Recommandé pour votre tranche d\'âge (40+ ans)',
        urgency: 'recommended',
        dueDate: '2025-12-31'
      });
    }
  }

  // Pneumocoque pour 65+
  if (user.age >= 65) {
    const pneumoRecord = vaccinationRecords.find(r => r.vaccineId === 'pneumococcal');
    if (!pneumoRecord) {
      recommendations.push({
        id: 'rec-pneumo',
        vaccine: vaccines.find(v => v.id === 'pneumococcal')!,
        reason: 'Fortement recommandé à partir de 65 ans',
        urgency: 'recommended'
      });
    }
  }

  // Si l'utilisateur a des enfants
  if (user.hasChildren) {
    recommendations.push({
      id: 'rec-family',
      vaccine: vaccines.find(v => v.id === 'flu')!,
      reason: 'Protégez votre famille : vous avez des enfants en bas âge',
      urgency: 'recommended'
    });
  }

  return recommendations;
};

// Vaccination Centers
export const vaccinationCenters: VaccinationCenter[] = [
  {
    id: 'center-1',
    name: 'Maison de Santé Paris 15',
    address: '12 Rue de la Convention',
    city: 'Paris',
    postalCode: '75015',
    type: 'Public',
    wait: '10 min',
    stock: 'Disponible',
    distance: '0.8 km',
    vaccines: ['Grippe', 'Pneumocoque'],
    openingHours: 'Lun-Ven 8h-19h, Sam 9h-13h',
    phone: '01 42 50 12 34',
    hasAppointment: true
  },
  {
    id: 'pharm-1',
    name: 'Pharmacie des Lilas',
    address: '45 Bd du Montparnasse',
    city: 'Paris',
    postalCode: '75006',
    type: 'Pharmacie',
    wait: 'Sur RDV',
    stock: 'Limité',
    distance: '1.2 km',
    vaccines: ['Grippe'],
    openingHours: 'Lun-Sam 9h-20h',
    phone: '01 43 26 85 90',
    hasAppointment: true,
    vaccinePrice: 6.20,
    nextAvailability: 'Disponible à partir du 30/11'
  },
  {
    id: 'center-2',
    name: 'Centre de Vaccination Hôtel-Dieu',
    address: '1 Parvis Notre-Dame',
    city: 'Paris',
    postalCode: '75004',
    type: 'Hôpital',
    wait: '1h 30',
    stock: 'Disponible',
    distance: '2.5 km',
    vaccines: ['Grippe', 'Pneumocoque', 'DTP'],
    openingHours: '7j/7 9h-18h',
    phone: '01 42 34 82 34',
    hasAppointment: true
  },
  {
    id: 'center-3',
    name: 'Cabinet Infirmier Durand',
    address: '8 Rue de la Paix',
    city: 'Paris',
    postalCode: '75002',
    type: 'Privé',
    wait: 'Sur RDV',
    stock: 'Rupture',
    distance: '3.1 km',
    vaccines: ['Grippe'],
    openingHours: 'Lun-Ven 9h-18h sur RDV',
    phone: '01 42 61 77 88',
    hasAppointment: false,
    nextAvailability: 'Disponible à partir du 05/12'
  },
  {
    id: 'center-4',
    name: 'Gymnase Japy - Centre Éphémère',
    address: '2 Rue Japy',
    city: 'Paris',
    postalCode: '75011',
    type: 'Centre Éphémère',
    wait: '5 min',
    stock: 'Disponible',
    distance: '4.0 km',
    vaccines: ['Grippe'],
    openingHours: 'Jeu-Dim 10h-17h',
    phone: '01 48 05 42 17',
    hasAppointment: true
  },
  {
    id: 'pharm-2',
    name: 'Pharmacie de la République',
    address: '89 Avenue de la République',
    city: 'Paris',
    postalCode: '75011',
    type: 'Pharmacie',
    wait: 'Sur RDV',
    stock: 'Disponible',
    distance: '4.5 km',
    vaccines: ['Grippe', 'Pneumocoque'],
    openingHours: 'Lun-Sam 8h30-20h30',
    phone: '01 43 55 21 09',
    hasAppointment: true,
    vaccinePrice: 6.20
  },
  {
    id: 'pharm-3',
    name: 'Pharmacie du Centre',
    address: '15 Rue de la République',
    city: 'Lyon',
    postalCode: '69003',
    type: 'Pharmacie',
    wait: 'Sur RDV',
    stock: 'Disponible',
    distance: '0.5 km',
    vaccines: ['Grippe'],
    openingHours: 'Lun-Sam 8h30-19h30',
    phone: '04 72 60 12 34',
    hasAppointment: true,
    vaccinePrice: 6.20
  },
  {
    id: 'pharm-4',
    name: 'Pharmacie Lafayette',
    address: '28 Cours Lafayette',
    city: 'Lyon',
    postalCode: '69003',
    type: 'Pharmacie',
    wait: 'Sur RDV',
    stock: 'Disponible',
    distance: '0.8 km',
    vaccines: ['Grippe'],
    openingHours: 'Lun-Ven 9h-19h, Sam 9h-18h',
    phone: '04 78 62 45 67',
    hasAppointment: true,
    vaccinePrice: 6.20
  }
];

// National Statistics
export interface NationalStats {
  incidenceRate: number;
  incidenceTrend: string;
  vaccinationRate: number;
  vaccinationTrend: string;
  emergencyVisits: number;
  emergencyTrend: string;
  r0: number;
  r0Trend: string;
}

export const nationalStats: NationalStats = {
  incidenceRate: 245,
  incidenceTrend: '+12%',
  vaccinationRate: 68.4,
  vaccinationTrend: '+2.1%',
  emergencyVisits: 12450,
  emergencyTrend: 'Stable',
  r0: 1.12,
  r0Trend: '-0.05'
};

// Regional Data
export interface RegionalData {
  name: string;
  incidence: number;
  status: 'Épidémie' | 'Pré-épidémique' | 'Modéré' | 'Calme';
  color: 'danger' | 'warning' | 'success';
}

export const regionalData: RegionalData[] = [
  { name: 'Île-de-France', incidence: 85, status: 'Épidémie', color: 'danger' },
  { name: 'Auvergne-Rhône-Alpes', incidence: 65, status: 'Pré-épidémique', color: 'warning' },
  { name: 'Hauts-de-France', incidence: 78, status: 'Épidémie', color: 'danger' },
  { name: 'Nouvelle-Aquitaine', incidence: 30, status: 'Calme', color: 'success' },
  { name: 'Occitanie', incidence: 45, status: 'Modéré', color: 'warning' },
  { name: 'Grand Est', incidence: 72, status: 'Pré-épidémique', color: 'warning' },
  { name: 'Provence-Alpes-Côte d\'Azur', incidence: 55, status: 'Modéré', color: 'warning' },
  { name: 'Bretagne', incidence: 28, status: 'Calme', color: 'success' }
];
