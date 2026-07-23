export default function Loading() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center pt-24"
      role="status"
      aria-label="Loading"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-peak/20 border-t-peak" />
        <p className="text-sm tracking-[0.2em] text-[var(--muted)] uppercase">
          Loading
        </p>
      </div>
    </div>
  );
}
