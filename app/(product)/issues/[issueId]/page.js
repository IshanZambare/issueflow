import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/badge";
import Modal from "@/components/modal";
import IssueForm from "@/components/issue-form";
import FlashMessage from "@/components/flash-message";
import ActivityItem from "@/components/activity-item";
import { ConfirmSubmitButton, SubmitButton } from "@/components/form-controls";
import {
  addComment,
  changeIssuePriority,
  changeIssueStatus,
  deleteIssue,
  updateIssue,
} from "@/actions/issue-actions";
import { requireUser } from "@/lib/auth";
import { getIssueById, getOwnedProjects } from "@/lib/data";
import { formatDate } from "@/lib/helpers";
import { PRIORITIES, STATUSES } from "@/lib/constants";

export async function generateMetadata({ params }) {
  const { issueId } = await params;
  return { title: `Issue ${issueId.slice(-5)}` };
}

export default async function IssueDetailPage({ params, searchParams }) {
  const user = await requireUser();
  const [{ issueId }, query] = await Promise.all([params, searchParams]);
  const [issue, projects] = await Promise.all([
    getIssueById(issueId, user.id),
    getOwnedProjects(user.id),
  ]);
  if (!issue) notFound();

  const comments = [...issue.comments].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const activity = [...issue.activity].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div className="page-wrap issue-detail-wrap">
      <div className="mb-7 flex min-w-0 items-center gap-2 text-sm text-muted">
        <Link href="/issues" className="hover:text-ink">Issues</Link><span>/</span><Link href={`/projects/${issue.project._id}`} className="hidden truncate hover:text-ink sm:block">{issue.project.name}</Link><span className="hidden sm:block">/</span><span className="truncate text-ink">{issue.title}</span>
      </div>
      <FlashMessage success={query.success} error={query.error} />

      <header className="issue-detail-header">
        <div className="min-w-0 flex-1">
          <div className="mb-4 flex flex-wrap items-center gap-2"><Badge>{issue.type}</Badge><Badge>{issue.priority}</Badge><Badge>{issue.status}</Badge></div>
          <h1>{issue.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
            <span>Project <Link href={`/projects/${issue.project._id}`} className="font-medium text-ink hover:text-moss-700">{issue.project.name}</Link></span>
            <span>Created {formatDate(issue.createdAt)}</span>
            <span>Updated {formatDate(issue.updatedAt)}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Modal trigger="Edit issue" title="Edit issue" description="Change the issue details; important changes will be recorded." tone="quiet">
            <IssueForm action={updateIssue} projects={projects} issue={issue} returnTo={`/issues/${issue._id}`} />
          </Modal>
          <form action={deleteIssue}>
            <input type="hidden" name="issueId" value={issue._id} />
            <ConfirmSubmitButton message={`Delete “${issue.title}”?`}>Delete</ConfirmSubmitButton>
          </form>
        </div>
      </header>

      <div className="issue-detail-grid">
        <div className="min-w-0 space-y-8">
          <section className="detail-section">
            <p className="panel-kicker">Issue context</p>
            <h2>Description</h2>
            <p className="whitespace-pre-wrap leading-7 text-[#465149]">{issue.description}</p>
          </section>

          <section id="comments" className="detail-section scroll-mt-6">
            <div className="mb-6 flex items-end justify-between gap-4"><div><p className="panel-kicker">Discussion</p><h2>Comments <span>{comments.length}</span></h2></div></div>
            <form action={addComment} className="comment-form">
              <input type="hidden" name="issueId" value={issue._id} />
              <input type="hidden" name="returnTo" value={`/issues/${issue._id}`} />
              <label className="field-label" htmlFor="comment-text">Add context or a progress note</label>
              <textarea id="comment-text" name="text" className="field-input min-h-28 resize-y" placeholder="Write a comment…" required maxLength="1000" />
              <div className="mt-3 flex justify-end"><SubmitButton>Comment</SubmitButton></div>
            </form>
            <div className="mt-7 space-y-4">
              {comments.length ? comments.map((comment) => (
                <article key={comment._id} className="comment-card">
                  <div className="flex items-start gap-3"><span className="avatar small" aria-hidden="true">{comment.author.charAt(0).toUpperCase()}</span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><strong>{comment.author}</strong><time>{formatDate(comment.createdAt)}</time></div><p>{comment.text}</p></div></div>
                </article>
              )) : <div className="mini-empty"><span>＋</span><p>No comments yet. Add the first useful update.</p></div>}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="side-panel">
            <div className="side-panel-heading"><p className="panel-kicker">Workflow</p><h2>Move the issue</h2></div>
            <form action={changeIssueStatus} className="quick-action-form">
              <input type="hidden" name="issueId" value={issue._id} /><input type="hidden" name="returnTo" value={`/issues/${issue._id}`} />
              <label htmlFor="quick-status">Status</label>
              <select id="quick-status" name="status" defaultValue={issue.status}>{STATUSES.map((value) => <option key={value}>{value}</option>)}</select>
              <SubmitButton>Update</SubmitButton>
            </form>
            <form action={changeIssuePriority} className="quick-action-form border-t border-line">
              <input type="hidden" name="issueId" value={issue._id} /><input type="hidden" name="returnTo" value={`/issues/${issue._id}`} />
              <label htmlFor="quick-priority">Priority</label>
              <select id="quick-priority" name="priority" defaultValue={issue.priority}>{PRIORITIES.map((value) => <option key={value}>{value}</option>)}</select>
              <SubmitButton>Update</SubmitButton>
            </form>
          </section>

          <section className="side-panel">
            <div className="side-panel-heading"><p className="panel-kicker">Audit trail</p><h2>Activity</h2></div>
            <div className="px-5 pt-2">{activity.map((entry) => <ActivityItem key={entry._id} entry={entry} />)}</div>
          </section>
        </aside>
      </div>
    </div>
  );
}
