
export interface MotherProfile {
  name: string;
  birthType: 'Vaginal' | 'C-Section' | 'Other';
  birthDate: string;
  childrenCount: number;
  childAges: string[];
  location: string;
  medicalNotes: string;
  diagnoses: string[];
}

export interface CheckIn {
  id: string;
  date: string;
  mood: number;
  pain: number;
  nausea: number;
  swelling: boolean;
  fatigue: number;
  milkSupply: 'Low' | 'Moderate' | 'Good' | 'Oversupply' | 'Not Breastfeeding';
}

export interface CommunityPost {
  id: string;
  author: string;
  location: string;
  content: string;
  timestamp: string;
  category: 'Question' | 'Win' | 'Vent' | 'Meetup';
  likes: number;
}

export interface MeetupEvent {
  id: string;
  placeName: string;
  placeType: 'Park' | 'Coffee Shop' | 'Library' | 'Other';
  address: string;
  date: string;
  time: string;
  hostName: string;
  attendeesCount: number;
}

export interface Recipe {
  name: string;
  ingredients: string[];
  instructions: string;
}

export interface PostpartumState {
  profile: MotherProfile | null;
  checkIns: CheckIn[];
  streak: number;
  communityPosts: CommunityPost[];
  meetups: MeetupEvent[];
}

export interface AIAdvice {
  summary: string;
  concerns: string[];
  selfCareTips: string[];
  healthInsight: string; // Specific medical info based on notes
  recipes: Recipe[];     // Easy recipes (e.g. for iron)
  affirmation: string;
}

// Added missing DailyTask interface
export interface DailyTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

// Added missing ActionItem interface
export interface ActionItem {
  id: string;
  goal: string;
  targetDate: string;
  status: 'active' | 'completed';
  dailyTasks: DailyTask[];
}

// Added missing LabMarker interface
export interface LabMarker {
  name: string;
  value: number;
  unit: string;
}

// Added missing LabResult interface
export interface LabResult {
  id: string;
  date: string;
  markers: LabMarker[];
}

// Added missing Patient interface
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  primaryCondition: string;
  actionItems: ActionItem[];
  labHistory: LabResult[];
}

// Added missing AIInsight interface for clinical analysis
export interface AIInsight {
  summary: string;
  trendAnalysis: string;
  concerns: string[];
  recommendations: string[];
}

// Updated AIAdvice to include sources field
export interface AIAdvice {
  summary: string;
  concerns: string[];
  selfCareTips: string[];
  healthInsight: string;
  recipes: Recipe[];
  affirmation: string;
  sources: string[]; // New field for sources of information
}

