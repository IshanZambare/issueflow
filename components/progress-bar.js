import { completionPercentage } from "@/lib/helpers";

export default function ProgressBar({ resolved, total, showLabel = true }) {
  const percentage = completionPercentage(resolved, total);

  return (
    <div>
      {showLabel && (
        <div className="mb-2 flex items-center justify-between text-xs text-muted">
          <span>{resolved} of {total} resolved</span>
          <span className="font-medium text-ink">{percentage}%</span>
        </div>
      )}
      <div
        className="h-1.5 overflow-hidden rounded-full bg-[#e8ece8]"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label={`${percentage}% complete`}
      >
        <span
          className="block h-full rounded-full bg-moss-600 transition-[width] duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
