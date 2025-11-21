'use client'

import React, { useState, useEffect } from "react";
import { Provider } from "react-redux";
import { store, persistor } from "./store";

// Safe fallback gate that ignores props if undefined
function FallbackGate(props) {
  return <>{props?.children || null}</>;
}

export default function AppProvider({ children }) {
  const [Gate, setGate] = useState(() => FallbackGate);

  useEffect(() => {
    import("redux-persist/integration/react").then((mod) => {
      if (mod?.PersistGate) {
        setGate(() => mod.PersistGate);
      }
    });
  }, []);

  const GateComp = Gate;

  return (
    <Provider store={store}>
      <GateComp persistor={persistor} loading={null}>
        {children}
      </GateComp>
    </Provider>
  );
}
