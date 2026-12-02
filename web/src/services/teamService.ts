// web/src/services/teamService.ts
const API_BASE_URL = 'http://localhost:5095/api';

export interface ApiTeam {
    id: number;
    name: string;
    country: string;
    sport: string;
    logo: string;
    color: string;
}

export const fetchAllTeams = async (): Promise<ApiTeam[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/teams`);
        if (!response.ok) throw new Error('Failed to fetch teams');
        return await response.json();
    } catch (error) {
        console.error('Error fetching teams:', error);
        return [];
    }
};

export const fetchTeamById = async (id: number): Promise<ApiTeam | null> => {
    try {
        const response = await fetch(`${API_BASE_URL}/teams/${id}`);
        if (!response.ok) return null;
        return await response.json();
    } catch (error) {
        console.error('Error fetching team:', error);
        return null;
    }
};