import Image from "next/image";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <Image src="/nimbus.svg" alt="Nimbus" width={131} height={32} preload />
      <h1 className="text-3xl font-semibold tracking-tight text-balance">
        Your app is ready to build
      </h1>
      <p className="max-w-md text-lg leading-8 text-muted-foreground">
        Tell your AI assistant what you need, or edit{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground">
          src/app/page.tsx
        </code>{" "}
        to replace this page.
      </p>
    </main>
  );
}
