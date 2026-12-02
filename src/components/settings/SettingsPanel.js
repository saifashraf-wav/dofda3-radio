"use client";

import { Globe, Bell, Moon, CircleHelp, ChevronRight } from "lucide-react";

import { useSettings } from "@/context/SettingsContext";

import SettingsRow from "./SettingsRow";
import ToggleSwitch from "./ToggleSwitch";

export default function SettingsPanel() {
  const {
    language,
    setLanguage,
    notifications,
    setNotifications,
    darkMode,
    setDarkMode,
  } = useSettings();

  return (
    <section className="mx-auto w-full max-w-2xl text-foreground">
      <h1 className="mb-8 text-3xl font-bold">Settings</h1>

      <SettingsRow icon={Globe} title="Language">
        <select
          aria-label="Language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="cursor-pointer rounded-md bg-surface px-4 py-2 text-foreground focus:outline-2 focus:outline-accent"
        >
          <option value="EN">EN</option>
          <option value="AR">AR</option>
        </select>
      </SettingsRow>

      <SettingsRow icon={Bell} title="Notifications">
        <ToggleSwitch
          label="Notifications"
          enabled={notifications}
          onChange={setNotifications}
        />
      </SettingsRow>

      <SettingsRow icon={Moon} title="Dark mode">
        <ToggleSwitch
          label="Dark mode"
          enabled={darkMode}
          onChange={setDarkMode}
        />
      </SettingsRow>

      <SettingsRow icon={CircleHelp} title="Help">
        <ChevronRight size={20} />
      </SettingsRow>
    </section>
  );
}
