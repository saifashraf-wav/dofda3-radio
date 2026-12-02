import RadioSection from "@/components/radio/RadioSection";
import MusicPlayer from "@/components/player/MusicPlayer";
import NewReleases from "@/components/releases/NewReleases";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-8 sm:gap-8 sm:px-6 lg:px-8">
      <RadioSection />
      <MusicPlayer />
      <NewReleases />
    </div>
  );
}
