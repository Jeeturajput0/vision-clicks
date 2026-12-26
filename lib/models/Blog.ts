import "server-only";

import { Schema, model, models, type Model } from "mongoose";
import type { BlogPost } from "@/data/blog-details";

const BlogSchema = new Schema<BlogPost>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    coverImage: { type: String, default: "" },
    author: { type: String, default: "Vision Clicks Team" },
    publishedAt: { type: String, required: true },
    published: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "blogs",
  }
);

export const BlogModel =
  (models.Blog as Model<BlogPost> | undefined) ??
  model<BlogPost>("Blog", BlogSchema);
