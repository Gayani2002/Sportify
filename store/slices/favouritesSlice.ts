import { getFavourites, storeFavourites } from '@/services/storage';
import { Event, FavoriteItem, FavouritesState, Team } from '@/types/sport.types';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: FavouritesState = {
  items: [],
};

export const loadFavourites = createAsyncThunk<FavoriteItem[]>('favourites/load', async () => {
  const favourites = await getFavourites();
  
  // Filter out any invalid items (migration from old format)
  const validFavourites = favourites.filter(item => {
    if (!item || typeof item !== 'object') return false;
    if (!item.type || !item.id || !item.data) return false;
    return true;
  });
  
  // If we filtered out items, save the cleaned list
  if (validFavourites.length !== favourites.length) {
    await storeFavourites(validFavourites);
  }
  
  return validFavourites;
});

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavouriteTeam: (state, action: PayloadAction<Team>) => {
      const team = action.payload;
      const index = state.items.findIndex((item) => item.type === 'team' && item.id === team.idTeam);

      if (index !== -1) {
        state.items.splice(index, 1);
      } else {
        state.items.push({ type: 'team', id: team.idTeam, data: team });
      }

      storeFavourites(state.items);
    },
    toggleFavouriteEvent: (state, action: PayloadAction<Event>) => {
      const event = action.payload;
      const index = state.items.findIndex((item) => item.type === 'event' && item.id === event.idEvent);

      if (index !== -1) {
        state.items.splice(index, 1);
      } else {
        state.items.push({ type: 'event', id: event.idEvent, data: event });
      }

      storeFavourites(state.items);
    },
    clearAllFavourites: (state) => {
      state.items = [];
      storeFavourites([]);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadFavourites.fulfilled, (state, action: PayloadAction<FavoriteItem[]>) => {
      state.items = action.payload;
    });
  },
});

export const { toggleFavouriteTeam, toggleFavouriteEvent, clearAllFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;