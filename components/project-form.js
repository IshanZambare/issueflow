import { SubmitButton } from "@/components/form-controls";

export default function ProjectForm({ action, project, returnTo }) {
  return (
    <form action={action} className="space-y-5">
      {project && <input type="hidden" name="projectId" value={project._id} />}
      {returnTo && <input type="hidden" name="returnTo" value={returnTo} />}
      <div>
        <label className="field-label" htmlFor="project-name">Project name</label>
        <input
          id="project-name"
          name="name"
          className="field-input"
          defaultValue={project?.name || ""}
          placeholder="e.g. PlacementIQ Website"
          required
          minLength="2"
          maxLength="80"
        />
      </div>
      <div>
        <label className="field-label" htmlFor="project-description">Description</label>
        <textarea
          id="project-description"
          name="description"
          className="field-input min-h-28 resize-y"
          defaultValue={project?.description || ""}
          placeholder="What is this project responsible for?"
          required
          maxLength="400"
        />
      </div>
      <div className="flex justify-end pt-1">
        <SubmitButton>{project ? "Save changes" : "Create project"}</SubmitButton>
      </div>
    </form>
  );
}
