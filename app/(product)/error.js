"use client";

export default function ProductError({ reset }) {
  return (
    <div className="page-wrap">
      <div className="empty-state min-h-[420px]">
        <span className="empty-mark" aria-hidden="true">!</span>
        <h1>Something went wrong</h1>
        <p>IssueFlow could not load this view. Check the database connection and try again.</p>
        <button type="button" className="button button-primary mt-6" onClick={reset}>Try again</button>
      </div>
    </div>
  );
}
