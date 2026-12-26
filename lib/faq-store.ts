import "server-only";

import { connectToDatabase } from "@/lib/mongodb";
import { FaqModel } from "@/lib/models/Faq";
import { faqItems as seedFaqs, type FaqItem } from "@/data/faq-details";

function toFaqItem(faq: FaqItem): FaqItem {
  return {
    question: faq.question,
    answer: faq.answer,
  };
}

async function ensureSeeded() {
  const count = await FaqModel.countDocuments();
  if (count > 0 || seedFaqs.length === 0) return;

  try {
    await FaqModel.insertMany(seedFaqs, { ordered: false });
  } catch {
    // Another request may have seeded the collection at the same time.
  }
}

export async function getAllFaqs(): Promise<FaqItem[]> {
  try {
    await connectToDatabase();
    await ensureSeeded();
    const docs = await FaqModel.find().sort({ _id: 1 }).lean();
    return docs.map((doc) => toFaqItem(doc as unknown as FaqItem));
  } catch (error) {
    console.error("Failed to load FAQs from MongoDB:", error);
    return seedFaqs;
  }
}

export async function saveFaqs(faqs: FaqItem[]) {
  await connectToDatabase();
  const nextFaqs = faqs.map(toFaqItem);

  await FaqModel.deleteMany({});
  if (nextFaqs.length > 0) {
    await FaqModel.insertMany(nextFaqs);
  }

  return nextFaqs;
}
