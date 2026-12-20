export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <section className="mx-auto flex max-w-xl flex-col items-center text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-primary-foreground">
          O
        </div>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          OpenWindow
        </h1>

        <p className="mt-4 text-lg text-muted">
          Connect. Share. Discover. Belong.
        </p>

        <p className="mt-6 max-w-md text-sm leading-7 text-muted">
          A new social experience is taking shape.
          Built for connection, creativity, and community.
        </p>

        <div className="mt-8 rounded-full border border-border px-5 py-2 text-sm text-muted">
          Coming Soon
        </div>
      </section>
    </main>
  );
}
