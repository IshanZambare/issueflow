import Link from "next/link";
import Modal from "@/components/modal";
import IssueForm from "@/components/issue-form";
import IssueWorkspace from "@/components/issue-workspace";
import FlashMessage from "@/components/flash-message";
import { createIssue } from "@/actions/issue-actions";
import { requireUser } from "@/lib/auth";
import { getIssues, getOwnedProjects } from "@/lib/data";
import { ISSUE_TYPES, PRIORITIES, STATUSES } from "@/lib/constants";

export const metadata = { title: "Issues" };

export default async function IssuesPage({ searchParams }) {
  const user = await requireUser();
  const params = await searchParams;
  const filters = {
    search: params.search || "",
    status: params.status || "",
    priority: params.priority || "",
    type: params.type || "",
    project: params.project || "",
    sort: params.sort || "newest",
  };
  const [issues, projects] = await Promise.all([
    getIssues(user.id, filters),
    getOwnedProjects(user.id),
  ]);
  const hasFilters = Object.entries(filters).some(([key, value]) => value && !(key === "sort" && value === "newest"));

  return (
    <div className="page-wrap wide">
      <header className="page-header">
        <div><p className="page-kicker">Engineering workspace</p><h1>Issues</h1><p>Search the backlog, focus the queue, and move work through its lifecycle.</p></div>
        {projects.length ? (
          <Modal trigger="New issue" title="Create an issue" description="Capture enough detail that the next step is clear.">
            <IssueForm action={createIssue} projects={projects} returnTo="/issues" />
          </Modal>
        ) : (
          <Link href="/projects" className="button button-primary"><span>＋</span> Create a project first</Link>
        )}
      </header>

      <FlashMessage success={params.success} error={params.error} />

      <form className="filter-bar" method="get" action="/issues">
        <div className="search-field">
          <span aria-hidden="true">⌕</span>
          <label className="sr-only" htmlFor="issue-search">Search issues</label>
          <input id="issue-search" name="search" defaultValue={filters.search} placeholder="Search issues..." />
        </div>
        <label className="sr-only" htmlFor="status-filter">Status</label>
        <select id="status-filter" name="status" defaultValue={filters.status}><option value="">All statuses</option>{STATUSES.map((value) => <option key={value}>{value}</option>)}</select>
        <label className="sr-only" htmlFor="priority-filter">Priority</label>
        <select id="priority-filter" name="priority" defaultValue={filters.priority}><option value="">All priorities</option>{PRIORITIES.map((value) => <option key={value}>{value}</option>)}</select>
        <label className="sr-only" htmlFor="type-filter">Type</label>
        <select id="type-filter" name="type" defaultValue={filters.type}><option value="">All types</option>{ISSUE_TYPES.map((value) => <option key={value}>{value}</option>)}</select>
        <label className="sr-only" htmlFor="project-filter">Project</label>
        <select id="project-filter" name="project" defaultValue={filters.project}><option value="">All projects</option>{projects.map((project) => <option key={project._id} value={project._id}>{project.name}</option>)}</select>
        <label className="sr-only" htmlFor="sort-filter">Sort</label>
        <select id="sort-filter" name="sort" defaultValue={filters.sort}><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="priority">Priority</option></select>
        <button className="button button-dark button-small" type="submit">Apply</button>
        {hasFilters && <Link href="/issues" className="filter-clear">Clear</Link>}
      </form>

      {!projects.length ? (
        <div className="empty-state min-h-[430px]"><span className="empty-mark" aria-hidden="true">□</span><h2>Create a project first</h2><p>Every issue belongs to a project, which keeps the workspace understandable.</p><Link href="/projects" className="button button-primary mt-6">Go to projects</Link></div>
      ) : (
        <IssueWorkspace issues={issues} />
      )}
    </div>
  );
}
