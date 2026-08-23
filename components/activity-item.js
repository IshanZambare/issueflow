import Link from "next/link";
import { formatRelativeTime } from "@/lib/helpers";

const labels = {
  issue_created: "created this issue",
  issue_updated: "updated issue details",
  status_changed: "changed status",
  priority_changed: "changed priority",
  type_changed: "changed issue type",
  comment_added: "added a comment",
};

export default function ActivityItem({ entry, linked = false }) {
  const content = (
    <div className="activity-item">
      <span className="activity-line" aria-hidden="true" />
      <span className="activity-dot" aria-hidden="true" />
      <div className="min-w-0 flex-1 pb-6">
        <p className="text-sm leading-6 text-ink">
          <span className="font-medium">{entry.actor}</span>{" "}
          {labels[entry.action] || "updated the issue"}
          {linked && <span className="font-medium"> “{entry.issueTitle}”</span>}
        </p>
        {entry.from && entry.to && (
          <p className="mt-1 text-xs text-muted">
            <span className="line-through opacity-70">{entry.from}</span>
            <span className="px-1.5" aria-hidden="true">→</span>
            <span className="font-medium text-ink">{entry.to}</span>
          </p>
        )}
        <p className="mt-1.5 text-[11px] text-muted">{formatRelativeTime(entry.createdAt)}</p>
      </div>
    </div>
  );

  return linked ? <Link href={`/issues/${entry.issueId}`} className="block">{content}</Link> : content;
}
