import Link from "next/link";
import { notFound } from "next/navigation";
import Modal from "@/components/modal";
import ProjectForm from "@/components/project-form";
import IssueForm from "@/components/issue-form";
import IssueWorkspace from "@/components/issue-workspace";
import ProgressBar from "@/components/progress-bar";
import FlashMessage from "@/components/flash-message";
import { ConfirmSubmitButton } from "@/components/form-controls";
import { createIssue } from "@/actions/issue-actions";
import { deleteProject, updateProject } from "@/actions/project-actions";
import { requireUser } from "@/lib/auth";
import { getProjectDetails } from "@/lib/data";

export async function generateMetadata({ params }) {
  const { projectId } = await params;
  return { title: `Project ${projectId.slice(-5)}` };
}

export default async function ProjectDetailPage({ params, searchParams }) {
  const user = await requireUser();
  const [{ projectId }, query] = await Promise.all([params, searchParams]);
  const data = await getProjectDetails(projectId, user.id);
  if (!data) notFound();

  const { project, issues } = data;
  const resolved = issues.filter((issue) => issue.status === "Resolved").length;
  const counts = {
    open: issues.filter((issue) => issue.status === "Open").length,
    inProgress: issues.filter((issue) => issue.status === "In Progress").length,
    resolved,
  };
  const displayIssues = issues.map((issue) => ({ ...issue, project: { _id: project._id, name: project.name } }));

  return (
    <div className="page-wrap">
      <div className="mb-7 flex items-center gap-2 text-sm text-muted">
        <Link href="/projects" className="hover:text-ink">Projects</Link><span>/</span><span className="truncate text-ink">{project.name}</span>
      </div>
      <FlashMessage success={query.success} error={query.error} />
      <header className="project-detail-header">
        <div className="min-w-0">
          <div className="flex items-center gap-4"><span className="project-mark large" aria-hidden="true">{project.name.slice(0, 2).toUpperCase()}</span><div><p className="page-kicker">Engineering project</p><h1>{project.name}</h1></div></div>
          <p className="mt-5 max-w-2xl leading-7 text-muted">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Modal trigger="Edit project" title="Edit project" description="Update the name or clarify the project scope." tone="quiet">
            <ProjectForm action={updateProject} project={project} returnTo={`/projects/${project._id}`} />
          </Modal>
          <Modal trigger="New issue" title="Create an issue" description={`Add work to ${project.name}.`}>
            <IssueForm action={createIssue} projects={[project]} defaultProjectId={project._id} returnTo={`/projects/${project._id}`} />
          </Modal>
        </div>
      </header>

      <section className="project-summary">
        <div className="summary-counts">
          <div><span>Open</span><strong>{counts.open}</strong></div>
          <div><span>In progress</span><strong>{counts.inProgress}</strong></div>
          <div><span>Resolved</span><strong>{counts.resolved}</strong></div>
        </div>
        <div className="min-w-0 flex-1"><ProgressBar resolved={resolved} total={issues.length} /></div>
      </section>

      <section className="mt-10">
        <div className="section-title-row"><div><p className="panel-kicker">Project backlog</p><h2>Issues</h2></div></div>
        {issues.length ? (
          <IssueWorkspace issues={displayIssues} />
        ) : (
          <div className="empty-state min-h-[340px]"><span className="empty-mark" aria-hidden="true">◇</span><h2>No issues yet</h2><p>Create the first issue to begin tracking work for this project.</p></div>
        )}
      </section>

      <section className="danger-zone">
        <div><h2>Delete project</h2><p>This permanently deletes the project and all of its issues, comments, and activity.</p></div>
        <form action={deleteProject}>
          <input type="hidden" name="projectId" value={project._id} />
          <ConfirmSubmitButton message={`Delete ${project.name} and every issue inside it?`}>Delete project</ConfirmSubmitButton>
        </form>
      </section>
    </div>
  );
}
