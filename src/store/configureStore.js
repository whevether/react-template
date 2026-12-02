import { configureStore as configureToolkitStore } from "@reduxjs/toolkit";
import { axiosInstance, request } from "utils/request";
import rootReducer from "./reducers/index.js";

export function configureStore(initialState) {
  const store = configureToolkitStore({
    reducer: rootReducer,
    preloadedState: initialState,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
      thunk: { extraArgument: axiosInstance },
    }),
    devTools: process.env.NODE_ENV !== "production",
  });

  request();

  if (typeof __BUILD_TYPE__ !== "undefined" && __BUILD_TYPE__ === "webpack") {
    import.meta.webpackHot?.accept("./reducers/index.js", () => {
      store.replaceReducer(rootReducer);
    });
  } else if (import.meta.hot) {
    import.meta.hot.accept("./reducers/index.js", (module) => {
      if (module) store.replaceReducer(module.default);
    });
  }

  return { store };
}
