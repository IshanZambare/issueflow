"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireActionUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { isValidId, validateProjectInput } from "@/lib/validation";
import { messagePath, readableError, safeReturnPath } from "@/actions/action-helpers";
import Issue from "@/models/Issue";
import Project from "@/models/Project";

export async function createProject(formData) {
  let destination = "/projects";

  try {
    const user = await requireActionUser();
    const result = validateProjectInput(formData);

    if (result.error) {
      destination = messagePath("/projects", "error", result.error);
    } else {
      await connectDB();
      const project = await Project.create({
        ...result.data,
        ownerId: user.id,
        ownerEmail: user.email || "",
      });
      revalidatePath("/dashboard");
      revalidatePath("/projects");
      destination = messagePath(
        `/projects/${project._id}`,
        "success",
        "Project created."
      );
    }
  } catch (error) {
    destination = messagePath("/projects", "error", readableError(error));
  }

  redirect(destination);
}

export async function updateProject(formData) {
  const projectId = String(formData.get("projectId") || "");
  const fallback = safeReturnPath(formData.get("returnTo"), "/projects");
  let destination = fallback;

  try {
    const user = await requireActionUser();
    const result = validateProjectInput(formData);

    if (!isValidId(projectId)) {
      destination = messagePath(fallback, "error", "Project not found.");
    } else if (result.error) {
      destination = messagePath(fallback, "error", result.error);
    } else {
      await connectDB();
      const project = await Project.findOneAndUpdate(
        { _id: projectId, ownerId: user.id },
        result.data,
        { new: true, runValidators: true }
      );

      destination = project
        ? messagePath(fallback, "success", "Project updated.")
        : messagePath(fallback, "error", "Project not found or not owned by you.");
      revalidatePath("/dashboard");
      revalidatePath("/projects");
      revalidatePath(`/projects/${projectId}`);
    }
  } catch (error) {
    destination = messagePath(fallback, "error", readableError(error));
  }

  redirect(destination);
}

export async function deleteProject(formData) {
  const projectId = String(formData.get("projectId") || "");
  let destination = "/projects";

  try {
    const user = await requireActionUser();

    if (!isValidId(projectId)) {
      destination = messagePath("/projects", "error", "Project not found.");
    } else {
      await connectDB();
      const project = await Project.findOne({ _id: projectId, ownerId: user.id });

      if (!project) {
        destination = messagePath(
          "/projects",
          "error",
          "Project not found or not owned by you."
        );
      } else {
        await Issue.deleteMany({ project: projectId, ownerId: user.id });
        await project.deleteOne();
        revalidatePath("/dashboard");
        revalidatePath("/projects");
        revalidatePath("/issues");
        destination = messagePath(
          "/projects",
          "success",
          "Project and its issues deleted."
        );
      }
    }
  } catch (error) {
    destination = messagePath("/projects", "error", readableError(error));
  }

  redirect(destination);
}
