import Image from "next/image";
import Link from "next/link";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <Image
        src="/images/logo.svg"
        height={60}
        width={60}
        alt="Dofda3 Akhdar logo"
      />

      <div>
        <p className="text-xl font-bold text-foreground">DOFDA3</p>

        <p className="text-sm font-semibold text-accent">AKHDAR</p>
      </div>
    </Link>
  );
}

export default Logo;
