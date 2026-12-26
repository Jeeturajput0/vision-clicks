import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminRequestAuthorised } from "@/lib/admin-api";
import { getAllFaqs, saveFaqs } from "@/lib/faq-store";
import type { FaqItem } from "@/data/faq-details";

function normaliseFaq(faq: FaqItem): FaqItem {
  return {
    question: faq.question.trim(),
    answer: faq.answer.trim(),
  };
}

export async function GET() {
  if (!(await isAdminRequestAuthorised())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const faqs = await getAllFaqs();
    return NextResponse.json({ faqs });
  } catch (error) {
    console.error("Failed to load FAQs:", error);
    return NextResponse.json(
      { error: "Unable to load FAQs from database" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminRequestAuthorised())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { faqs?: FaqItem[] };
  if (!Array.isArray(body.faqs)) {
    return NextResponse.json(
      { error: "FAQs array is required" },
      { status: 400 }
    );
  }

  for (const faq of body.faqs) {
    if (!faq.question?.trim() || !faq.answer?.trim()) {
      return NextResponse.json(
        { error: "Every FAQ requires a question and an answer" },
        { status: 400 }
      );
    }
  }

  try {
    const faqs = await saveFaqs(body.faqs.map(normaliseFaq));
    revalidatePath("/", "layout");
    return NextResponse.json({ faqs });
  } catch (error) {
    console.error("Failed to save FAQs:", error);
    return NextResponse.json(
      { error: "Unable to save FAQs to database" },
      { status: 500 }
    );
  }
}
