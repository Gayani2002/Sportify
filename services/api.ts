import { AuthResponse, LoginCredentials, RegisterData, User } from '@/types/auth.types';
import { League, Team } from '@/types/sport.types';
import axios, { AxiosInstance } from 'axios';

const SPORTS_API_BASE = 'https://www.thesportsdb.com/api/v1/json/3';
const AUTH_API_BASE = 'https://dummyjson.com';

// Create axios instances
const sportsApi: AxiosInstance = axios.create({
  baseURL: SPORTS_API_BASE,
  timeout: 10000,
});

const authApi: AxiosInstance = axios.create({
  baseURL: AUTH_API_BASE,
  timeout: 10000,
});

// Authentication APIs
export const loginUser = async (
  credentials: LoginCredentials
): Promise<AuthResponse> => {
  try {
    const response = await authApi.post('/auth/login', {
      username: credentials.username,
      password: credentials.password,
      expiresInMins: 60,
    });

    return {
      user: {
        id: response.data.id,
        username: response.data.username,
        email: response.data.email,
        firstName: response.data.firstName,
        lastName: response.data.lastName,
        gender: response.data.gender,
        image: response.data.image,
      },
      token: response.data.token,
      refreshToken: response.data.refreshToken,
    };
  } catch (error: any) {
    throw new Error(error.response?.data?.message || 'Login failed');
  }
};

export const fetchAuthenticatedUser = async (token: string): Promise<User> => {
  try {
    const response = await authApi.get('/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      withCredentials: true,
    });

    return {
      id: response.data.id,
      username: response.data.username,
      email: response.data.email,
      firstName: response.data.firstName,
      lastName: response.data.lastName,
      gender: response.data.gender,
      image: response.data.image,
    };
  } catch (error: any) {
    throw new Error(error.response?.data?.message || 'Failed to load profile');
  }
};

export const registerUser = async (
  userData: RegisterData
): Promise<{ success: boolean; message: string }> => {
  // Simulated registration (DummyJSON doesn't support real registration)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Registration successful. Please login.',
      });
    }, 1000);
  });
};

// Sports APIs
export const fetchTeams = async (searchQuery: string = 'Arsenal'): Promise<Team[]> => {
  try {
    const response = await sportsApi.get(`/searchteams.php?t=${searchQuery}`);
    return response.data.teams || [];
  } catch (error) {
    console.error('Error fetching teams:', error);
    throw new Error('Failed to fetch teams');
  }
};

export const fetchTeamDetails = async (teamId: string): Promise<Team | null> => {
  try {
    const response = await sportsApi.get(`/lookupteam.php?id=${teamId}`);
    return response.data.teams ? response.data.teams[0] : null;
  } catch (error) {
    console.error('Error fetching team details:', error);
    throw new Error('Failed to fetch team details');
  }
};

export const fetchLeagues = async (): Promise<League[]> => {
  try {
    const response = await sportsApi.get('/all_leagues.php');
    return response.data.leagues || [];
  } catch (error) {
    console.error('Error fetching leagues:', error);
    throw new Error('Failed to fetch leagues');
  }
};

export const searchTeamsByLeague = async (leagueName: string): Promise<Team[]> => {
  try {
    const response = await sportsApi.get(`/search_all_teams.php?l=${leagueName}`);
    return response.data.teams || [];
  } catch (error) {
    console.error('Error fetching league teams:', error);
    throw new Error('Failed to fetch league teams');
  }
};