import "server-only";

import { Schema, model, models, type Model } from "mongoose";
import type { ServiceDetail } from "@/data/service-details";

const ServiceSchema = new Schema<ServiceDetail>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    highlights: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "services",
  }
);

export const ServiceModel =
  (models.Service as Model<ServiceDetail> | undefined) ??
  model<ServiceDetail>("Service", ServiceSchema);
