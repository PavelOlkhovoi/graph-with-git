import { configureStore } from '@reduxjs/toolkit'
import figureSlice from './slices/figureSlice'

export const store = configureStore({
  reducer: {
    figure: figureSlice,
  },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch