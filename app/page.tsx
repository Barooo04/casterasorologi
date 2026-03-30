import Image from "next/image";

export default function Home() {
  return (
    <main className="relative h-screen w-full overflow-hidden bg-[#0d0d0f] text-white">
      <Image
        src="/images/orologio.png"
        alt="Orologio di lusso"
        fill
        priority
        className="object-contain object-center scale-[0.55] opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/55" />

      <section className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <Image
          src="/images/logo.png"
          alt="Casteras Orologeria Meccanica"
          width={360}
          height={360}
          priority
          className="absolute top-4 left-1/2 h-auto w-[240px] -translate-x-1/2 sm:top-6 sm:w-[320px] md:top-8 md:w-[360px]"
        />

        <p className="mb-3 text-sm uppercase tracking-[0.35em] text-zinc-300 sm:text-base">
          Casteras Orologeria Meccanica
        </p>
        <h1 className="text-4xl font-semibold tracking-wide sm:text-5xl md:text-6xl">
          Sito in costruzione
        </h1>
        <p className="mt-6 max-w-xl text-sm text-zinc-200 sm:text-base">
          Stiamo preparando una nuova esperienza online dedicata al mondo degli
          orologi di pregio. Torna presto.
        </p>
      </section>
    </main>
  );
}
