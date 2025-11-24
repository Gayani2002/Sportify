import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { SportsState, Team, League } from '@/types/sport.types';
import { fetchTeams, fetchTeamDetails, fetchLeagues } from '@/services/api';

const initialState: SportsState = {
  teams: [],
  leagues: [],
  selectedTeam: null,
  loading: false,
  error: null,
};

export const getTeams = createAsyncThunk<Team[], string, { rejectValue: string }>(
  'sports/getTeams',
  async (searchQuery = 'Arsenal', { rejectWithValue }) => {
    try {
      const data = await fetchTeams(searchQuery);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const getTeamDetails = createAsyncThunk<Team | null, string, { rejectValue: string }>(
  'sports/getTeamDetails',
  async (teamId, { rejectWithValue }) => {
    try {
      const data = await fetchTeamDetails(teamId);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const getAllLeagues = createAsyncThunk<League[], void, { rejectValue: string }>(
  'sports/getAllLeagues',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchLeagues();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const sportsSlice = createSlice({
  name: 'sports',
  initialState,
  reducers: {
    clearSelectedTeam: (state) => {
      state.selectedTeam = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get teams
      .addCase(getTeams.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTeams.fulfilled, (state, action: PayloadAction<Team[]>) => {
        state.loading = false;
        state.teams = action.payload;
      })
      .addCase(getTeams.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch teams';
      })
      // Get team details
      .addCase(getTeamDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(getTeamDetails.fulfilled, (state, action: PayloadAction<Team | null>) => {
        state.loading = false;
        state.selectedTeam = action.payload;
      })
      .addCase(getTeamDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch team details';
      })
      // Get leagues
      .addCase(getAllLeagues.fulfilled, (state, action: PayloadAction<League[]>) => {
        state.leagues = action.payload;
      });
  },
});

export const { clearSelectedTeam } = sportsSlice.actions;
export default sportsSlice.reducer;