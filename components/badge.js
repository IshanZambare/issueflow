const tones = {
  Open: "badge-slate",
  "In Progress": "badge-blue",
  Review: "badge-amber",
  Resolved: "badge-green",
  Critical: "badge-red",
  High: "badge-orange",
  Medium: "badge-violet",
  Low: "badge-slate",
  Bug: "badge-red-soft",
  Feature: "badge-green-soft",
  Task: "badge-blue-soft",
};

export default function Badge({ children, dot = true }) {
  return (
    <span className={`badge ${tones[children] || "badge-slate"}`}>
      {dot && <span className="badge-dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
