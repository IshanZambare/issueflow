import Link from "next/link";
import Badge from "@/components/badge";
import Modal from "@/components/modal";
import IssueForm from "@/components/issue-form";
import ProgressBar from "@/components/progress-bar";
import ActivityItem from "@/components/activity-item";
import { createIssue } from "@/actions/issue-actions";
import { requireUser } from "@/lib/auth";
import { getDashboardData, getOwnedProjects } from "@/lib/data";
import { completionPercentage } from "@/lib/helpers";

export const metadata = { title: "Dashboard" };

const statCards = [
  { key: "open", label: "Open issues", mark: "○", tone: "slate" },
  { key: "inProgress", label: "In progress", mark: "◐", tone: "blue" },
  { key: "critical", label: "Critical", mark: "!", tone: "red" },
  { key: "resolved", label: "Resolved", mark: "✓", tone: "green" },
];

export default async function DashboardPage() {
  const user = await requireUser();
  const [data, projects] = await Promise.all([
    getDashboardData(user.id),
    getOwnedProjects(user.id),
  ]);

  return (
    <div className="page-wrap">
      <header className="page-header">
        <div>
          <p className="page-kicker">Workspace overview</p>
          <h1>Good to see you, {(user.name || "developer").split(" ")[0]}.</h1>
          <p>Here is what needs your attention across active projects.</p>
        </div>
        {projects.length ? (
          <Modal trigger="New issue" title="Create an issue" description="Capture the work, set its importance, and connect it to a project.">
            <IssueForm action={createIssue} projects={projects} returnTo="/dashboard" />
          </Modal>
        ) : (
          <Link href="/projects" className="button button-primary"><span>＋</span> New project</Link>
        )}
      </header>

      <section className="stat-grid" aria-label="Issue statistics">
        {statCards.map((card) => (
          <article key={card.key} className="stat-card">
            <div className={`stat-mark stat-${card.tone}`} aria-hidden="true">{card.mark}</div>
            <div><p>{card.label}</p><strong>{data.stats[card.key]}</strong></div>
          </article>
        ))}
      </section>

      <div className="dashboard-grid">
        <section className="panel dashboard-attention">
          <div className="panel-heading">
            <div><p className="panel-kicker">Priority queue</p><h2>Needs attention</h2></div>
            <Link href="/issues?priority=Critical" className="panel-link">View issues <span>→</span></Link>
          </div>
          {data.needsAttention.length ? (
            <div className="divide-y divide-line">
              {data.needsAttention.map((issue) => (
                <Link key={issue._id} href={`/issues/${issue._id}`} className="attention-row group">
                  <span className="attention-priority" data-priority={issue.priority} aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <strong className="block truncate group-hover:text-moss-700">{issue.title}</strong>
                    <small>{issue.project?.name || "Unknown project"}</small>
                  </span>
                  <span className="flex flex-wrap justify-end gap-1.5"><Badge>{issue.type}</Badge><Badge>{issue.priority}</Badge></span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mini-empty"><span>✓</span><p>No high-priority unresolved work.</p></div>
          )}
        </section>

        <section className="panel dashboard-activity">
          <div className="panel-heading"><div><p className="panel-kicker">Latest changes</p><h2>Recent activity</h2></div></div>
          <div className="px-5 pt-1">
            {data.recentActivity.length ? data.recentActivity.map((entry) => (
              <ActivityItem key={entry._id} entry={entry} linked />
            )) : <div className="mini-empty border-0"><span>⌁</span><p>Activity will appear as issues change.</p></div>}
          </div>
        </section>

        <section className="panel dashboard-progress">
          <div className="panel-heading">
            <div><p className="panel-kicker">Delivery signal</p><h2>Project progress</h2></div>
            <Link href="/projects" className="panel-link">All projects <span>→</span></Link>
          </div>
          {data.projectProgress.length ? (
            <div className="grid gap-0 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {data.projectProgress.slice(0, 4).map((project) => (
                <Link key={project._id} href={`/projects/${project._id}`} className="project-progress-item group">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div><h3 className="group-hover:text-moss-700">{project.name}</h3><p>{project.total} total issues</p></div>
                    <strong>{completionPercentage(project.resolved, project.total)}%</strong>
                  </div>
                  <ProgressBar resolved={project.resolved} total={project.total} />
                </Link>
              ))}
            </div>
          ) : (
            <div className="mini-empty"><span>□</span><div><p>No projects yet.</p><Link href="/projects">Create the first project →</Link></div></div>
          )}
        </section>
      </div>
    </div>
  );
}
