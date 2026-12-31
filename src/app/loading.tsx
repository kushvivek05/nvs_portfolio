export default function Loading() {
  return (
    <section className="flex min-h-[50vh] items-center justify-center bg-canvas px-5 py-20">
      <div className="flex flex-col items-center gap-3">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-hairline border-t-accent"
          aria-hidden="true"
        />
        <span className="font-mono text-xs text-ink-muted">Loading...</span>
      </div>
    </section>
  );
}
