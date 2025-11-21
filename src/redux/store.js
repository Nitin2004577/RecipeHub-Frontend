import { configureStore } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import persistReducer from "redux-persist/es/persistReducer";
import rootReducer from "./rootReducer";
import persistStore from "redux-persist/es/persistStore";
import { PERSIST, PAUSE, PURGE, REGISTER, REHYDRATE, FLUSH } from "redux-persist";


const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
         ignoreActions: [PERSIST,REHYDRATE, PURGE, REGISTER, FLUSH, PAUSE],
      },
    }),
});

const persistor = persistStore(store);

export { store, persistor };
