"use client";

import { createContext, useContext, useState } from "react";

import { useStore } from "zustand";
import { createPlayerStore } from "@/stores/playerStore";

const PlayerStoreContext = createContext(null);

export function PlayerStoreProvider({ children }) {
  const [store] = useState(() => createPlayerStore());

  return (
    <PlayerStoreContext.Provider value={store}>
      {children}
    </PlayerStoreContext.Provider>
  );
}

export function usePlayerStore(selector) {
  const store = useContext(PlayerStoreContext);

  if (!store) {
    throw new Error("usePlayerStore must be used inside PlayerStoreProvider");
  }

  return useStore(store, selector);
}
