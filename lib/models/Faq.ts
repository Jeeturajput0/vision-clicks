import "server-only";

import { Schema, model, models, type Model } from "mongoose";
import type { FaqItem } from "@/data/faq-details";

const FaqSchema = new Schema<FaqItem>(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "faqs",
  }
);

export const FaqModel =
  (models.Faq as Model<FaqItem> | undefined) ??
  model<FaqItem>("Faq", FaqSchema);
