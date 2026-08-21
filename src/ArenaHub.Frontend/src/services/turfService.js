import api from './api';

// Fallback venues structured matching ASP.NET Core TurfDto schema
const FALLBACK_TURFS = [
  {
    id: 1,
    sportId: 1,
    sportName: 'Cricket',
    turfTypeId: 1,
    turfTypeName: 'Indoor Box Pitch',
    name: 'Thunderbolt Cricket Arena',
    location: 'North Sports Complex, Zone A',
    hourlyRate: 1500,
    capacity: 14,
    rating: 4.9,
    operatingHours: '06:00 AM - 12:00 AM Midnight',
    imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
    description: 'Professional high-bounce indoor box cricket arena featuring high-density tensile safety netting, automated bowling machine hookups, digital scoreboards, and overhead anti-glare LED floodlights.',
    features: ['High Tensile Netting', 'Bowling Machine', 'Scoreboard', 'Night Floodlighting', 'Changing Rooms', 'Free Parking'],
    isActive: true,
  },
  {
    id: 2,
    sportId: 2,
    sportName: 'Football',
    turfTypeId: 2,
    turfTypeName: '5v5 AstroTurf',
    name: 'Premier Kickoff Pitch',
    location: 'Westside Athletic Club',
    hourlyRate: 2000,
    capacity: 10,
    rating: 4.8,
    operatingHours: '07:00 AM - 11:30 PM',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    description: 'FIFA-grade 5v5 synthetic grass turf with shock-absorbing SBR rubber infill, continuous perimeter rebound walls, dedicated player dugout benches, and spectator seating.',
    features: ['FIFA Grade Turf', 'Rebound Walls', 'Dugout Benches', 'Locker Rooms', 'Night Floodlighting'],
    isActive: true,
  },
  {
    id: 3,
    sportId: 2,
    sportName: 'Football',
    turfTypeId: 3,
    turfTypeName: '7v7 Championship Field',
    name: 'Champions Stadium Turf',
    location: 'Downtown Sports Hub',
    hourlyRate: 3500,
    capacity: 16,
    rating: 5.0,
    operatingHours: '06:00 AM - 01:00 AM (Late Night)',
    imageUrl: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80',
    description: 'Spacious 7v7 AstroTurf stadium setup designed for official league tournaments, high-intensity team scrimmages, corporate cups, and broadcast HD recording.',
    features: ['7v7 Full Pitch', 'Spectator Bleachers', 'HD Cam Recording', 'Tournament Ready', 'Locker Rooms'],
    isActive: true,
  },
  {
    id: 4,
    sportId: 1,
    sportName: 'Cricket',
    turfTypeId: 1,
    turfTypeName: 'Indoor Box Pitch',
    name: 'Apex Cricket Dome',
    location: 'East Park Arena',
    hourlyRate: 1800,
    capacity: 16,
    rating: 4.7,
    operatingHours: '08:00 AM - 12:00 AM Midnight',
    imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80',
    description: 'Climate-controlled indoor box pitch with anti-glare overhead canopy lighting, soft synthetic turf carpet for optimal ball pace and spin, and refreshment lounge access.',
    features: ['Climate Controlled', 'Anti-Glare Lights', 'Equipment Rental', 'Refreshment Lounge', 'Night Floodlighting'],
    isActive: true,
  },
];

/**
 * Fetch all turfs with optional filtering (sportId, turfTypeId, activeOnly)
 */
export const getAllTurfs = async (params = {}) => {
  try {
    const response = await api.get('/turfs', { params });
    if (response.data && response.data.success && response.data.data) {
      return response.data.data.map((t) => ({
        ...t,
        operatingHours: t.operatingHours || '06:00 AM - 12:00 AM',
      }));
    }
    return response.data || FALLBACK_TURFS;
  } catch (error) {
    console.warn('Backend API unreachable for GET /api/turfs. Returning fallback turf structure.', error.message);
    let filtered = [...FALLBACK_TURFS];
    if (params.sportId) {
      filtered = filtered.filter((t) => t.sportId === Number(params.sportId));
    }
    if (params.turfTypeId) {
      filtered = filtered.filter((t) => t.turfTypeId === Number(params.turfTypeId));
    }
    return filtered;
  }
};

/**
 * Fetch single turf by ID
 */
export const getTurfById = async (id) => {
  try {
    const response = await api.get(`/turfs/${id}`);
    if (response.data && response.data.success && response.data.data) {
      const data = response.data.data;
      return {
        ...data,
        operatingHours: data.operatingHours || '06:00 AM - 12:00 AM',
      };
    }
    const turf = FALLBACK_TURFS.find((t) => t.id === Number(id));
    return turf || response.data || null;
  } catch (error) {
    console.warn(`Backend API unreachable for GET /api/turfs/${id}. Returning fallback turf.`, error.message);
    const turf = FALLBACK_TURFS.find((t) => t.id === Number(id));
    if (turf) return turf;
    throw new Error(`Turf facility with ID ${id} was not found.`);
  }
};
