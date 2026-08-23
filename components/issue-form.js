import { ISSUE_TYPES, PRIORITIES, STATUSES } from "@/lib/constants";
import { SubmitButton } from "@/components/form-controls";

export default function IssueForm({ action, projects, issue, defaultProjectId, returnTo }) {
  return (
    <form action={action} className="space-y-5">
      {issue && <input type="hidden" name="issueId" value={issue._id} />}
      {returnTo && <input type="hidden" name="returnTo" value={returnTo} />}
      <div>
        <label className="field-label" htmlFor="issue-title">Issue title</label>
        <input
          id="issue-title"
          name="title"
          className="field-input"
          defaultValue={issue?.title || ""}
          placeholder="Describe the work clearly"
          required
          maxLength="120"
        />
      </div>
      <div>
        <label className="field-label" htmlFor="issue-description">Description</label>
        <textarea
          id="issue-description"
          name="description"
          className="field-input min-h-32 resize-y"
          defaultValue={issue?.description || ""}
          placeholder="Add context, expected behaviour, and useful details."
          required
          maxLength="2500"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="issue-project">Project</label>
          <select
            id="issue-project"
            name="project"
            className="field-input"
            defaultValue={issue?.project?._id || issue?.project || defaultProjectId || ""}
            required
          >
            <option value="" disabled>Choose project</option>
            {projects.map((project) => (
              <option key={project._id} value={project._id}>{project.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="issue-type">Type</label>
          <select id="issue-type" name="type" className="field-input" defaultValue={issue?.type || "Bug"}>
            {ISSUE_TYPES.map((value) => <option key={value}>{value}</option>)}
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="issue-priority">Priority</label>
          <select id="issue-priority" name="priority" className="field-input" defaultValue={issue?.priority || "Medium"}>
            {PRIORITIES.map((value) => <option key={value}>{value}</option>)}
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="issue-status">Status</label>
          <select id="issue-status" name="status" className="field-input" defaultValue={issue?.status || "Open"}>
            {STATUSES.map((value) => <option key={value}>{value}</option>)}
          </select>
        </div>
      </div>
      <div className="flex justify-end pt-1">
        <SubmitButton>{issue ? "Save changes" : "Create issue"}</SubmitButton>
      </div>
    </form>
  );
}
