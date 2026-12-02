import Image from "next/image";
import GenreSelector from "./GenreSelector";

export default function RadioSection() {
  return (
    <section className="flex flex-col items-center px-6 py-8">
      <h1 className="text-center text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
        So.... What would you <span className="text-accent">like</span>
        <br />
        to listen to today?
      </h1>

      <Image
        src="/images/frog-mascot.svg"
        width={180}
        height={180}
        alt="Dofda3 Akhdar mascot"
        className="h-auto w-24 sm:w-32 lg:w-40"
      />

      <GenreSelector />

      <p className="mt-6 text-center text-lg font-medium text-foreground">
        Or just press <span className="text-accent">play</span> and let the mood
        decide
      </p>
    </section>
  );
}
