"use client";

import React from "react";
import { Provider } from "react-redux";
import store, { persistor } from "./store"; // Import store and persistor
import { PersistGate } from "redux-persist/integration/react";

interface Props {
  children: React.ReactNode;
}

const ReduxProvider: React.FC<Props> = ({ children }) => {
  return (
    <Provider store={store}>
      <PersistGate
        //loading={<div>Loading persisted state...</div>}
        persistor={persistor}
      >
        {children}
      </PersistGate>
    </Provider>
  );
};

export default ReduxProvider;
