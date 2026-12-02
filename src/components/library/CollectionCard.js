import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CollectionCard({
  title,
  description,
  count,
  icon: Icon,
  href,
  iconClassName = "bg-green-normal text-white",
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-4 rounded-2xl bg-surface p-5 transition-colors hover:bg-active"
    >
      {/* Collection icon */}
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-xl ${iconClassName}`}
      >
        <Icon size={30} />
      </div>

      {/* Collection information */}
      <div className="flex-1">
        <h2 className="text-xl font-semibold text-foreground">{title}</h2>

        <p className="mt-1 text-sm opacity-70">{description}</p>
      </div>

      {/* Track count and navigation */}
      <div className="flex items-center justify-between">
        <span className="text-sm opacity-70">
          {count} {count === 1 ? "song" : "songs"}
        </span>

        <ArrowRight
          size={20}
          className="text-accent transition-transform group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}
