import mongoose from "mongoose";
import { ISSUE_TYPES, PRIORITIES, STATUSES } from "@/lib/constants";

const commentSchema = new mongoose.Schema(
  {
    author: { type: String, required: true, trim: true },
    authorEmail: { type: String, trim: true, lowercase: true },
    text: { type: String, required: true, trim: true, maxlength: 1000 },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const activitySchema = new mongoose.Schema(
  {
    action: { type: String, required: true },
    from: { type: String, default: "" },
    to: { type: String, default: "" },
    actor: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const issueSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 2500 },
    type: { type: String, required: true, enum: ISSUE_TYPES },
    priority: { type: String, required: true, enum: PRIORITIES },
    status: { type: String, required: true, enum: STATUSES, default: "Open" },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },
    ownerId: { type: String, required: true, index: true },
    ownerEmail: { type: String, trim: true, lowercase: true },
    comments: { type: [commentSchema], default: [] },
    activity: { type: [activitySchema], default: [] },
  },
  { timestamps: true }
);

issueSchema.index({ ownerId: 1, status: 1, priority: 1 });

export default mongoose.models.Issue || mongoose.model("Issue", issueSchema);
