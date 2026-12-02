import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { PlayerStoreProvider } from "@/context/PlayerStoreProvider";
import AudioEngine from "@/components/player/AudioEngine";
import { CollectionStoreProvider } from "@/context/CollectionStoreProvider";
import { SettingsProvider } from "@/context/SettingsContext";
import MiniPlayer from "@/components/player/MiniPlayer";
import MobileNavigation from "@/components/layout/MobileNavigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Dofda3 Akhdar | Radio",
  description: "Discover Arabic music and let the mood decide.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className={`${geistSans.className} bg-background text-foreground`}>
        <SettingsProvider>
          <PlayerStoreProvider>
            <CollectionStoreProvider>
              <AudioEngine />

              <div className="flex h-dvh overflow-hidden bg-background">
                {/* Desktop sidebar */}
                <div className="hidden shrink-0 lg:flex">
                  <Sidebar />
                </div>

                {/* Main application area */}
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="shrink-0">
                    <Header />
                  </div>

                  {/* Scrollable page content */}
                  <main className="min-h-0 flex-1 overflow-y-auto">
                    {children}
                  </main>

                  <MiniPlayer />

                  <MobileNavigation />
                </div>
              </div>
            </CollectionStoreProvider>
          </PlayerStoreProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
