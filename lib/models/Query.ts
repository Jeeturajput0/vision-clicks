import "server-only";

import { Schema, model, models, type Model } from "mongoose";

export type LeadQuery = {
  name: string;
  contact: string;
  email?: string;
  mobile?: string;
  interest: string;
  message: string;
  status: "new" | "contacted";
  createdAt?: Date;
};

const QuerySchema = new Schema<LeadQuery>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    contact: { type: String, required: true, trim: true, maxlength: 220 },
    email: { type: String, default: "", trim: true, maxlength: 180 },
    mobile: { type: String, default: "", trim: true, maxlength: 32 },
    interest: { type: String, default: "", trim: true, maxlength: 160 },
    message: { type: String, default: "", trim: true, maxlength: 5000 },
    status: { type: String, enum: ["new", "contacted"], default: "new" },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    versionKey: false,
    collection: "queries",
  },
);

export const QueryModel =
  (models.Query as Model<LeadQuery> | undefined) ??
  model<LeadQuery>("Query", QuerySchema);
