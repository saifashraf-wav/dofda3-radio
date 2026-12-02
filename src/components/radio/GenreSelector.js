"use client";

import { MicVocal, Guitar, Headphones, Music } from "lucide-react";

import { usePlayerStore } from "@/context/PlayerStoreProvider";

import GenreCard from "./GenreCard";

const genres = [
  { name: "Rap", icon: MicVocal },
  { name: "Rock", icon: Guitar },
  { name: "Hip Hop", icon: Headphones },
  { name: "Jazz", icon: Music },
];

export default function GenreSelector() {
  const selectedGenre = usePlayerStore((state) => state.selectedGenre);

  const startRadio = usePlayerStore((state) => state.startRadio);

  function handleSelect(genre) {
    startRadio(genre);
  }

  return (
    <div className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {genres.map((genre) => (
        <GenreCard
          key={genre.name}
          name={genre.name}
          icon={genre.icon}
          isSelected={selectedGenre === genre.name}
          onSelect={() => handleSelect(genre.name)}
        />
      ))}
    </div>
  );
}
