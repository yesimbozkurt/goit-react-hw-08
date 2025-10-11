import { configureStore } from '@reduxjs/toolkit'
import { combineReducers } from 'redux'
import storage from 'redux-persist/lib/storage'
import { persistReducer, persistStore } from 'redux-persist'
import authReducer from './auth/slice'
import contactsReducer from './contacts/slice'
import filtersReducer from './filters/slice'

const authPersistConfig = {
    key: 'auth',
    storage,
    whitelist: ['token', 'user'],
}

const rootReducer = combineReducers({
    contacts: persistReducer(contactsReducer),
    filters: persistReducer(filtersReducer),
    auth: persistReducer(authPersistConfig, authReducer),
});

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store);
export default store;
