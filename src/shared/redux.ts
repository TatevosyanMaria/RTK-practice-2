import {
  createSelector,
  createAsyncThunk,
  buildCreateSlice,
  asyncThunkCreator,
  type ThunkAction,
  type ThunkDispatch,
  type UnknownAction,
} from '@reduxjs/toolkit';
import { useDispatch, useSelector, useStore } from 'react-redux';

type AppStore = typeof import('../app/store').store;
type ExtraArgV = typeof import('../app/store').extraArgument;

export type AppState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
export type ExtraArgument = ExtraArgV;

export type AppThunk<R = void> = ThunkAction<
  R,
  AppState,
  ExtraArgument,
  UnknownAction
>;

export const useAppSelector = useSelector.withTypes<AppState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppStore = useStore.withTypes<AppStore>();
export const createAppSelector = createSelector.withTypes<AppState>();

export const createAppAsyncThunk = createAsyncThunk.withTypes<{
  state: AppState;
  dispatch: ThunkDispatch<AppState, ExtraArgument, UnknownAction>;
  extra: ExtraArgument;
}>();

export const createSlice = buildCreateSlice({
  creators: { asyncThunk: asyncThunkCreator },
});
