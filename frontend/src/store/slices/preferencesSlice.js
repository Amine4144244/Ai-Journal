import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: localStorage.getItem('theme') || 'light',
  fontSize: localStorage.getItem('fontSize') || 'medium',
};

// Apply theme on initial load
document.documentElement.className = initialState.theme;

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', state.theme);
      document.documentElement.className = state.theme;
    },
    setFontSize: (state, action) => {
      state.fontSize = action.payload;
      localStorage.setItem('fontSize', state.fontSize);
      // You can apply font size changes via a global CSS class if needed
    },
  },
});

export const { toggleTheme, setFontSize } = preferencesSlice.actions;

export default preferencesSlice.reducer;