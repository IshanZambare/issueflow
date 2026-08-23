import mongoose from "mongoose";
import { ISSUE_TYPES, PRIORITIES, STATUSES } from "@/lib/constants";

export function cleanText(value, maximumLength = 500) {
  return String(value || "").trim().slice(0, maximumLength);
}

export function isValidId(value) {
  return mongoose.Types.ObjectId.isValid(String(value || ""));
}

export function validateProjectInput(formData) {
  const name = cleanText(formData.get("name"), 80);
  const description = cleanText(formData.get("description"), 400);

  if (!name) return { error: "Project name is required." };
  if (name.length < 2) return { error: "Project name is too short." };
  if (!description) return { error: "Project description is required." };

  return { data: { name, description } };
}

export function validateIssueInput(formData) {
  const title = cleanText(formData.get("title"), 120);
  const description = cleanText(formData.get("description"), 2500);
  const project = cleanText(formData.get("project"), 50);
  const type = cleanText(formData.get("type"), 20);
  const priority = cleanText(formData.get("priority"), 20);
  const status = cleanText(formData.get("status"), 30) || "Open";

  if (!title) return { error: "Issue title is required." };
  if (!description) return { error: "Issue description is required." };
  if (!isValidId(project)) return { error: "Choose a valid project." };
  if (!ISSUE_TYPES.includes(type)) return { error: "Choose a valid issue type." };
  if (!PRIORITIES.includes(priority)) return { error: "Choose a valid priority." };
  if (!STATUSES.includes(status)) return { error: "Choose a valid status." };

  return { data: { title, description, project, type, priority, status } };
}

export function validateChoice(value, allowed, label) {
  const cleaned = cleanText(value, 30);
  if (!allowed.includes(cleaned)) return { error: `Choose a valid ${label}.` };
  return { data: cleaned };
}
