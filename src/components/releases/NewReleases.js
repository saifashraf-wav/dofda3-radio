import ReleaseCard from "./ReleaseCard";
import { mockReleases } from "@/data/mockReleases";

export default function NewReleases() {
  return (
    <section className="w-full space-y-5">
      {/* Section heading */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-foreground">New Releases</h2>

        <p className="text-sm text-foreground opacity-70">
          Fresh drops this week
        </p>
      </div>

      {/* Releases grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {mockReleases.map((release) => (
          <ReleaseCard key={release.id} release={release} />
        ))}
      </div>
    </section>
  );
}
