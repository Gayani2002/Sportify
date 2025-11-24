import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { FavouritesState, Team } from '@/types/sport.types';
import { storeFavourites, getFavourites } from '@/services/storage';

const initialState: FavouritesState = {
  items: [],
};

export const loadFavourites = createAsyncThunk<Team[]>('favourites/load', async () => {
  const favourites = await getFavourites();
  return favourites;
});

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite: (state, action: PayloadAction<Team>) => {
      const team = action.payload;
      const index = state.items.findIndex((item) => item.idTeam === team.idTeam);

      if (index !== -1) {
        state.items.splice(index, 1);
      } else {
        state.items.push(team);
      }

      storeFavourites(state.items);
    },
    clearAllFavourites: (state) => {
      state.items = [];
      storeFavourites([]);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadFavourites.fulfilled, (state, action: PayloadAction<Team[]>) => {
      state.items = action.payload;
    });
  },
});

export const { toggleFavourite, clearAllFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;