export default function Loading() {
  return (
    <div className="page-wrap animate-pulse" aria-live="polite" aria-label="Loading page">
      <div className="h-3 w-24 rounded bg-line" />
      <div className="mt-5 h-9 w-64 rounded bg-line" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => <div key={item} className="h-32 rounded-xl border border-line bg-panel" />)}
      </div>
      <p className="sr-only">Loading IssueFlow…</p>
    </div>
  );
}
