import Image from "next/image";
import Santral from "../../public/images/santral.jpg";

interface Props {
  title: string;
  alt: string;
}

// Compact dark header used by the inner pages.
export default function PageHero({ title, alt }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-ink">
      <Image
        src={Santral}
        fill
        alt={alt}
        priority
        sizes="100vw"
        className="object-cover -z-20 opacity-60"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-ink via-brand-ink/80 to-brand-green/40" />
      <div className="xl:container px-8 py-20 md:py-28">
        <span className="block h-1 w-12 rounded-full bg-brand-lime mb-6" />
        <h1 className="text-white text-4xl md:text-6xl font-extrabold tracking-tight uppercase">
          {title}
        </h1>
      </div>
    </section>
  );
}
