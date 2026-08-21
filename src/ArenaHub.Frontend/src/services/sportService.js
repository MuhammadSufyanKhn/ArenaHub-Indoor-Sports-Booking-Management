import api from './api';

const FALLBACK_SPORTS = [
  {
    id: 1,
    name: 'Cricket',
    description: 'Indoor Box Cricket pitch with professional netting and automated bowling machines.',
    isActive: true,
  },
  {
    id: 2,
    name: 'Football',
    description: '5v5 and 7v7 FIFA-grade synthetic AstroTurf fields with rebound walls.',
    isActive: true,
  },
];

/**
 * Fetch all active sports from ASP.NET Core API
 */
export const getAllSports = async () => {
  try {
    const response = await api.get('/sports');
    if (response.data && response.data.success && response.data.data) {
      return response.data.data;
    }
    return response.data || FALLBACK_SPORTS;
  } catch (error) {
    console.warn('Backend API unreachable for GET /api/sports. Returning fallback sports.', error.message);
    return FALLBACK_SPORTS;
  }
};
