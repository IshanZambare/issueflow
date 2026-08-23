"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireActionUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { PRIORITIES, STATUSES } from "@/lib/constants";
import {
  cleanText,
  isValidId,
  validateChoice,
  validateIssueInput,
} from "@/lib/validation";
import { messagePath, readableError, safeReturnPath } from "@/actions/action-helpers";
import Issue from "@/models/Issue";
import Project from "@/models/Project";

function actorName(user) {
  return user.name || user.email || "IssueFlow user";
}

function refreshIssuePaths(issueId, projectId) {
  revalidatePath("/dashboard");
  revalidatePath("/issues");
  if (issueId) revalidatePath(`/issues/${issueId}`);
  if (projectId) revalidatePath(`/projects/${projectId}`);
  revalidatePath("/projects");
}

export async function createIssue(formData) {
  const fallback = safeReturnPath(formData.get("returnTo"), "/issues");
  let destination = fallback;

  try {
    const user = await requireActionUser();
    const result = validateIssueInput(formData);

    if (result.error) {
      destination = messagePath(fallback, "error", result.error);
    } else {
      await connectDB();
      const project = await Project.findOne({
        _id: result.data.project,
        ownerId: user.id,
      });

      if (!project) {
        destination = messagePath(fallback, "error", "Project not found or not owned by you.");
      } else {
        const issue = await Issue.create({
          ...result.data,
          ownerId: user.id,
          ownerEmail: user.email || "",
          activity: [
            {
              action: "issue_created",
              actor: actorName(user),
            },
          ],
        });

        refreshIssuePaths(issue._id, project._id);
        destination = messagePath(
          `/issues/${issue._id}`,
          "success",
          "Issue created."
        );
      }
    }
  } catch (error) {
    destination = messagePath(fallback, "error", readableError(error));
  }

  redirect(destination);
}

export async function updateIssue(formData) {
  const issueId = String(formData.get("issueId") || "");
  const fallback = safeReturnPath(formData.get("returnTo"), `/issues/${issueId}`);
  let destination = fallback;

  try {
    const user = await requireActionUser();
    const result = validateIssueInput(formData);

    if (!isValidId(issueId)) {
      destination = messagePath("/issues", "error", "Issue not found.");
    } else if (result.error) {
      destination = messagePath(fallback, "error", result.error);
    } else {
      await connectDB();
      const [issue, project] = await Promise.all([
        Issue.findOne({ _id: issueId, ownerId: user.id }),
        Project.findOne({ _id: result.data.project, ownerId: user.id }),
      ]);

      if (!issue || !project) {
        destination = messagePath(
          fallback,
          "error",
          "Issue or project not found or not owned by you."
        );
      } else {
        const changes = [];
        for (const field of ["status", "priority", "type"]) {
          if (issue[field] !== result.data[field]) {
            changes.push({
              action: `${field}_changed`,
              from: issue[field],
              to: result.data[field],
              actor: actorName(user),
            });
          }
        }

        if (
          issue.title !== result.data.title ||
          issue.description !== result.data.description ||
          String(issue.project) !== String(result.data.project)
        ) {
          changes.push({ action: "issue_updated", actor: actorName(user) });
        }

        Object.assign(issue, result.data);
        issue.activity.push(...changes);
        await issue.save();
        refreshIssuePaths(issue._id, issue.project);
        destination = messagePath(fallback, "success", "Issue updated.");
      }
    }
  } catch (error) {
    destination = messagePath(fallback, "error", readableError(error));
  }

  redirect(destination);
}

export async function changeIssueStatus(formData) {
  await changeIssueField(formData, "status", STATUSES);
}

export async function changeIssuePriority(formData) {
  await changeIssueField(formData, "priority", PRIORITIES);
}

async function changeIssueField(formData, field, allowed) {
  const issueId = String(formData.get("issueId") || "");
  const fallback = safeReturnPath(formData.get("returnTo"), `/issues/${issueId}`);
  const result = validateChoice(formData.get(field), allowed, field);
  let destination = fallback;

  try {
    const user = await requireActionUser();

    if (!isValidId(issueId) || result.error) {
      destination = messagePath(
        fallback,
        "error",
        result.error || "Issue not found."
      );
    } else {
      await connectDB();
      const issue = await Issue.findOne({ _id: issueId, ownerId: user.id });

      if (!issue) {
        destination = messagePath(fallback, "error", "Issue not found or not owned by you.");
      } else if (issue[field] === result.data) {
        destination = messagePath(fallback, "success", `No ${field} change was needed.`);
      } else {
        issue.activity.push({
          action: `${field}_changed`,
          from: issue[field],
          to: result.data,
          actor: actorName(user),
        });
        issue[field] = result.data;
        await issue.save();
        refreshIssuePaths(issue._id, issue.project);
        destination = messagePath(fallback, "success", `${field[0].toUpperCase()}${field.slice(1)} updated.`);
      }
    }
  } catch (error) {
    destination = messagePath(fallback, "error", readableError(error));
  }

  redirect(destination);
}

export async function addComment(formData) {
  const issueId = String(formData.get("issueId") || "");
  const fallback = safeReturnPath(formData.get("returnTo"), `/issues/${issueId}`);
  const text = cleanText(formData.get("text"), 1000);
  let destination = fallback;

  try {
    const user = await requireActionUser();

    if (!isValidId(issueId)) {
      destination = messagePath("/issues", "error", "Issue not found.");
    } else if (!text) {
      destination = messagePath(fallback, "error", "Comment cannot be empty.");
    } else {
      await connectDB();
      const issue = await Issue.findOne({ _id: issueId, ownerId: user.id });

      if (!issue) {
        destination = messagePath(fallback, "error", "Issue not found or not owned by you.");
      } else {
        issue.comments.push({
          author: actorName(user),
          authorEmail: user.email || "",
          text,
        });
        issue.activity.push({
          action: "comment_added",
          actor: actorName(user),
        });
        await issue.save();
        refreshIssuePaths(issue._id, issue.project);
        destination = messagePath(`${fallback}#comments`, "success", "Comment added.");
      }
    }
  } catch (error) {
    destination = messagePath(fallback, "error", readableError(error));
  }

  redirect(destination);
}

export async function deleteIssue(formData) {
  const issueId = String(formData.get("issueId") || "");
  let destination = "/issues";

  try {
    const user = await requireActionUser();

    if (!isValidId(issueId)) {
      destination = messagePath("/issues", "error", "Issue not found.");
    } else {
      await connectDB();
      const issue = await Issue.findOneAndDelete({ _id: issueId, ownerId: user.id });

      if (!issue) {
        destination = messagePath(
          "/issues",
          "error",
          "Issue not found or not owned by you."
        );
      } else {
        refreshIssuePaths(null, issue.project);
        destination = messagePath("/issues", "success", "Issue deleted.");
      }
    }
  } catch (error) {
    destination = messagePath("/issues", "error", readableError(error));
  }

  redirect(destination);
}
