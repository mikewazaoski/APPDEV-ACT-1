import { applyMiddleware, combineReducers, createStore, Store } from 'redux';
import { persistReducer, persistStore, Persistor } from 'redux-persist';
import createSagaMiddleware from 'redux-saga';

import AsyncStorage from '@react-native-async-storage/async-storage';

import auth, { AuthState } from './auth';
import rootSaga from '../sagas';

const sagaMiddleware = createSagaMiddleware();

interface RootState {
    auth: AuthState;
}

const rootPersistConfig = {
    key: 'root',
    storage: AsyncStorage,
    blacklist: ['auth'],
};

const authPersistConfig = {
    key: 'auth',
    storage: AsyncStorage,
    blacklist: [], // Include all auth fields including registration
};

const rootReducer = combineReducers<RootState>({
    auth: persistReducer(authPersistConfig, auth) as any,
});

const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

export default (): { store: Store<RootState>; persistor: Persistor } => {
    const store = createStore(persistedReducer, applyMiddleware(sagaMiddleware)) as unknown as Store<RootState>;
    const persistor = persistStore(store);
    sagaMiddleware.run(rootSaga);
    
    return { store, persistor };
};
