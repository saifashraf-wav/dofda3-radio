"use client";

import { createContext, useContext, useState, useEffect } from "react";

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [notifications, setNotifications] = useState(false);

  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved settings
  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem("dofda3-settings");

      if (savedSettings) {
        const settings = JSON.parse(savedSettings);

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDarkMode(settings.darkMode ?? false);
        setLanguage(settings.language ?? "EN");
        setNotifications(settings.notifications ?? false);
      }
    } catch (error) {
      console.error("Could not load settings:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Apply theme
  useEffect(() => {
    if (!isLoaded) return;

    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode, isLoaded]);

  // Save settings
  useEffect(() => {
    if (!isLoaded) return;

    const settings = {
      darkMode,
      language,
      notifications,
    };

    try {
      localStorage.setItem("dofda3-settings", JSON.stringify(settings));
    } catch (error) {
      console.error("Could not save settings:", error);
    }
  }, [darkMode, language, notifications, isLoaded]);

  return (
    <SettingsContext.Provider
      value={{
        darkMode,
        setDarkMode,
        language,
        setLanguage,
        notifications,
        setNotifications,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error("useSettings must be used inside SettingsProvider");
  }

  return context;
}
