"use client";

import { useState } from "react";
import Link from "next/link";
import Badge from "@/components/badge";
import { formatRelativeTime } from "@/lib/helpers";
import { STATUSES } from "@/lib/constants";

function IssueRow({ issue }) {
  return (
    <Link href={`/issues/${issue._id}`} className="issue-row group">
      <span className="issue-type-mark" data-type={issue.type} aria-hidden="true">
        {issue.type === "Bug" ? "◇" : issue.type === "Feature" ? "✦" : "□"}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium text-ink group-hover:text-moss-700">
          {issue.title}
        </span>
        <span className="mt-1 block truncate text-xs text-muted">
          {issue.project?.name || "Unknown project"} · updated {formatRelativeTime(issue.updatedAt)}
        </span>
      </span>
      <span className="issue-row-badges">
        <Badge>{issue.type}</Badge>
        <Badge>{issue.priority}</Badge>
        <Badge>{issue.status}</Badge>
      </span>
      <span className="text-muted transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
    </Link>
  );
}

function BoardCard({ issue }) {
  return (
    <Link href={`/issues/${issue._id}`} className="board-card group">
      <div className="mb-4 flex items-center justify-between gap-3">
        <Badge>{issue.type}</Badge>
        <span className="text-[11px] text-muted">{formatRelativeTime(issue.updatedAt)}</span>
      </div>
      <h3 className="text-sm font-medium leading-5 text-ink group-hover:text-moss-700">
        {issue.title}
      </h3>
      <p className="mt-2 truncate text-xs text-muted">{issue.project?.name || "Unknown project"}</p>
      <div className="mt-4"><Badge>{issue.priority}</Badge></div>
    </Link>
  );
}

export default function IssueWorkspace({ issues }) {
  const [view, setView] = useState("list");

  if (!issues.length) {
    return (
      <div className="empty-state">
        <span className="empty-mark" aria-hidden="true">⌕</span>
        <h2>No issues match these filters</h2>
        <p>Clear a filter or create a new issue to keep work moving.</p>
      </div>
    );
  }

  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-sm text-muted">
          <span className="font-medium text-ink">{issues.length}</span> {issues.length === 1 ? "issue" : "issues"}
        </p>
        <div className="view-toggle" aria-label="Issue view">
          <button type="button" onClick={() => setView("list")} className={view === "list" ? "active" : ""}>
            List
          </button>
          <button type="button" onClick={() => setView("board")} className={view === "board" ? "active" : ""}>
            Board
          </button>
        </div>
      </div>

      {view === "list" ? (
        <div className="issue-list-card">{issues.map((issue) => <IssueRow key={issue._id} issue={issue} />)}</div>
      ) : (
        <div className="board-grid">
          {STATUSES.map((status) => {
            const columnIssues = issues.filter((issue) => issue.status === status);
            return (
              <div key={status} className="board-column">
                <div className="mb-3 flex items-center justify-between px-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{status}</span>
                  <span className="count-pill">{columnIssues.length}</span>
                </div>
                <div className="space-y-3">
                  {columnIssues.map((issue) => <BoardCard key={issue._id} issue={issue} />)}
                  {!columnIssues.length && <div className="board-empty">No issues</div>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
