import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store';

interface FiguresState {
    figures: string[]
  }

const initialState: FiguresState = {
  figures: ['1', '2'],
};

const playerSlice = createSlice({
  name: 'figure',
  initialState,
  reducers: {
    setFigures: (state, action: PayloadAction<string[]>) => {
      state.figures = action.payload;
    },
  },
});

export const { setFigures } = playerSlice.actions;
export const getFigures = (state: RootState) => state.figure.figures

export default playerSlice.reducer;