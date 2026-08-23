import { connectDB } from "@/lib/db";
import { escapeRegex, toPlain } from "@/lib/helpers";
import { PRIORITY_ORDER, PRIORITIES, STATUSES, ISSUE_TYPES } from "@/lib/constants";
import { isValidId } from "@/lib/validation";
import Issue from "@/models/Issue";
import Project from "@/models/Project";

export async function getDashboardData(ownerId) {
  await connectDB();

  const [projects, issues] = await Promise.all([
    Project.find({ ownerId }).sort({ updatedAt: -1 }).lean(),
    Issue.find({ ownerId })
      .select("title type priority status project activity createdAt updatedAt")
      .populate("project", "name")
      .sort({ updatedAt: -1 })
      .lean(),
  ]);

  const stats = {
    open: issues.filter((issue) => issue.status === "Open").length,
    inProgress: issues.filter((issue) => issue.status === "In Progress").length,
    critical: issues.filter(
      (issue) => issue.priority === "Critical" && issue.status !== "Resolved"
    ).length,
    resolved: issues.filter((issue) => issue.status === "Resolved").length,
  };

  const needsAttention = issues
    .filter(
      (issue) =>
        issue.status !== "Resolved" &&
        ["Critical", "High"].includes(issue.priority)
    )
    .sort(
      (a, b) =>
        PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
        new Date(b.updatedAt) - new Date(a.updatedAt)
    )
    .slice(0, 5);

  const recentActivity = issues
    .flatMap((issue) =>
      issue.activity.map((entry) => ({
        ...entry,
        issueId: issue._id,
        issueTitle: issue.title,
      }))
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  const projectProgress = projects.map((project) => {
    const projectIssues = issues.filter(
      (issue) => String(issue.project?._id || issue.project) === String(project._id)
    );
    const resolved = projectIssues.filter(
      (issue) => issue.status === "Resolved"
    ).length;

    return {
      ...project,
      total: projectIssues.length,
      resolved,
    };
  });

  return toPlain({ stats, needsAttention, recentActivity, projectProgress });
}

export async function getProjectsWithStats(ownerId) {
  await connectDB();

  const [projects, issues] = await Promise.all([
    Project.find({ ownerId }).sort({ updatedAt: -1 }).lean(),
    Issue.find({ ownerId }).select("project status").lean(),
  ]);

  const result = projects.map((project) => {
    const projectIssues = issues.filter(
      (issue) => String(issue.project) === String(project._id)
    );

    return {
      ...project,
      total: projectIssues.length,
      open: projectIssues.filter((issue) => issue.status !== "Resolved").length,
      resolved: projectIssues.filter((issue) => issue.status === "Resolved").length,
    };
  });

  return toPlain(result);
}

export async function getProjectDetails(projectId, ownerId) {
  if (!isValidId(projectId)) return null;
  await connectDB();

  const [project, issues] = await Promise.all([
    Project.findOne({ _id: projectId, ownerId }).lean(),
    Issue.find({ project: projectId, ownerId }).sort({ updatedAt: -1 }).lean(),
  ]);

  if (!project) return null;

  return toPlain({ project, issues });
}

export async function getOwnedProjects(ownerId) {
  await connectDB();
  const projects = await Project.find({ ownerId })
    .select("name description")
    .sort({ name: 1 })
    .lean();
  return toPlain(projects);
}

export async function getIssues(ownerId, filters = {}) {
  await connectDB();

  const query = { ownerId };
  const search = String(filters.search || "").trim().slice(0, 80);

  if (search) query.title = { $regex: escapeRegex(search), $options: "i" };
  if (STATUSES.includes(filters.status)) query.status = filters.status;
  if (PRIORITIES.includes(filters.priority)) query.priority = filters.priority;
  if (ISSUE_TYPES.includes(filters.type)) query.type = filters.type;
  if (isValidId(filters.project)) query.project = filters.project;

  const sort = filters.sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 };
  const issues = await Issue.find(query)
    .populate("project", "name")
    .sort(sort)
    .limit(200)
    .lean();

  if (filters.sort === "priority") {
    issues.sort(
      (a, b) =>
        PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
        new Date(b.updatedAt) - new Date(a.updatedAt)
    );
  }

  return toPlain(issues);
}

export async function getIssueById(issueId, ownerId) {
  if (!isValidId(issueId)) return null;
  await connectDB();

  const issue = await Issue.findOne({ _id: issueId, ownerId })
    .populate("project", "name description")
    .lean();

  return issue ? toPlain(issue) : null;
}
