import Link from "next/link";
import Modal from "@/components/modal";
import ProjectForm from "@/components/project-form";
import ProgressBar from "@/components/progress-bar";
import FlashMessage from "@/components/flash-message";
import { createProject } from "@/actions/project-actions";
import { requireUser } from "@/lib/auth";
import { getProjectsWithStats } from "@/lib/data";

export const metadata = { title: "Projects" };

export default async function ProjectsPage({ searchParams }) {
  const user = await requireUser();
  const [projects, params] = await Promise.all([getProjectsWithStats(user.id), searchParams]);

  return (
    <div className="page-wrap">
      <header className="page-header">
        <div><p className="page-kicker">Workspaces</p><h1>Projects</h1><p>Group related engineering work and see delivery progress at a glance.</p></div>
        <Modal trigger="New project" title="Create a project" description="Keep the scope clear; issues will carry the implementation detail.">
          <ProjectForm action={createProject} />
        </Modal>
      </header>

      <FlashMessage success={params.success} error={params.error} />

      {projects.length ? (
        <section className="project-grid">
          {projects.map((project) => (
            <Link key={project._id} href={`/projects/${project._id}`} className="project-card group">
              <div className="flex items-start justify-between gap-4">
                <span className="project-mark" aria-hidden="true">{project.name.slice(0, 2).toUpperCase()}</span>
                <span className="text-muted transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
              </div>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <div className="mt-auto pt-7">
                <div className="mb-5 flex items-center gap-5 border-t border-line pt-5 text-xs text-muted">
                  <span><strong className="text-ink">{project.open}</strong> open</span>
                  <span><strong className="text-ink">{project.resolved}</strong> resolved</span>
                </div>
                <ProgressBar resolved={project.resolved} total={project.total} />
              </div>
            </Link>
          ))}
        </section>
      ) : (
        <div className="empty-state min-h-[430px]">
          <span className="empty-mark" aria-hidden="true">□</span>
          <h2>No projects yet</h2>
          <p>Create a project first, then add bugs, features, and tasks to it.</p>
        </div>
      )}
    </div>
  );
}
