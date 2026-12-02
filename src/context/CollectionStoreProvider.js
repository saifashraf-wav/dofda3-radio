"use client";

import { createContext, useContext, useState, useEffect } from "react";

import { useStore } from "zustand";

import { createCollectionStore } from "@/stores/collectionStore";

const CollectionStoreContext = createContext(null);

const CollectionReadyContext = createContext(false);

export function CollectionStoreProvider({ children }) {
  const [store] = useState(() => createCollectionStore());

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function restoreCollection() {
      try {
        await store.persist?.rehydrate();
      } catch (error) {
        console.error("Could not restore collection:", error);
      } finally {
        if (active) {
          setIsReady(true);
        }
      }
    }

    restoreCollection();

    return () => {
      active = false;
    };
  }, [store]);

  return (
    <CollectionStoreContext.Provider value={store}>
      <CollectionReadyContext.Provider value={isReady}>
        {children}
      </CollectionReadyContext.Provider>
    </CollectionStoreContext.Provider>
  );
}

export function useCollectionStore(selector) {
  const store = useContext(CollectionStoreContext);

  if (!store) {
    throw new Error(
      "useCollectionStore must be used inside CollectionStoreProvider",
    );
  }

  return useStore(store, selector);
}

export function useCollectionReady() {
  return useContext(CollectionReadyContext);
}
