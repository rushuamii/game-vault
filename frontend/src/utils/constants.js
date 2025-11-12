export const APP_NAME = import.meta.env.VITE_APP_NAME;
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Gaming Color Palette - Modern 2025 Gaming Theme
export const COLORS = {
  primary: '#8B5CF6',      // Purple
  secondary: '#06B6D4',    // Cyan
  accent: '#F59E0B',       // Amber
  success: '#10B981',      // Green
  danger: '#EF4444',       // Red
  dark: '#0F172A',         // Slate Dark
  darkLight: '#1E293B',    // Slate
  textLight: '#94A3B8',    // Slate Light
};

// Game Platforms
export const PLATFORMS = [
  { value: 'pc', label: 'PC' },
  { value: 'playstation', label: 'PlayStation' },
  { value: 'xbox', label: 'Xbox' },
  { value: 'nintendo', label: 'Nintendo Switch' },
  { value: 'mobile', label: 'Mobile' },
];

// Popular Games
export const POPULAR_GAMES = [
  'Valorant', 'League of Legends', 'CS:GO', 'Fortnite', 
  'Apex Legends', 'PUBG', 'Genshin Impact', 'Overwatch',
  'Rainbow Six Siege', 'Rocket League'
];

// Account Ranks
export const RANKS = [
  'Bronze', 'Silver', 'Gold', 'Platinum', 
  'Diamond', 'Master', 'Grandmaster', 'Challenger'
];

// Regions
export const REGIONS = [
  { value: 'na', label: 'North America' },
  { value: 'eu', label: 'Europe' },
  { value: 'asia', label: 'Asia' },
  { value: 'oce', label: 'Oceania' },
  { value: 'latam', label: 'Latin America' },
];

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

// Quotation Status
export const QUOTATION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};
