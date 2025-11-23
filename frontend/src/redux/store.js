import { combineReducers, configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice.js'
import {
  
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import postReducer from './postSlice.js'
import socketReducer from './socketSlice.js'
import chatReducer from './chatSlice.js'
import rtnReducer from './rtnSlice.js'

const persistConfig = {
  key: 'root',
  version: 1,
  storage,
 
}
 const rootReducer = combineReducers({
  auth:authReducer,
  post:postReducer,
  socketio:socketReducer,
  chat:chatReducer,
  rtn:rtnReducer
 })

const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export  default store