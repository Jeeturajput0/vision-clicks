"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { useAdminAuth } from "@/components/admin/AdminShell";
import type { FaqItem } from "@/data/faq-details";

const emptyFaq: FaqItem = {
  question: "",
  answer: "",
};

export default function AdminFaqsPage() {
  const { logout } = useAdminAuth();
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<FaqItem | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;

    fetch("/api/admin/faqs")
      .then(async (response) => {
        if (response.status === 401) {
          await logout();
          throw new Error("Session expired. Please log in again.");
        }
        if (!response.ok) throw new Error("Unable to load FAQs");
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setFaqs(data.faqs);
        setLoading(false);
      })
      .catch((error) => {
        if (!active) return;
        setNotice(error instanceof Error ? error.message : "Unable to load FAQs");
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [logout]);

  const filteredFaqs = useMemo(() => {
    const query = search.toLowerCase();
    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
    );
  }, [search, faqs]);

  function openNewFaq() {
    setEditingIndex(null);
    setNotice("");
    setSelected({ ...emptyFaq });
  }

  function openEdit(index: number) {
    const faq = faqs[index];
    if (!faq) return;
    setEditingIndex(index);
    setNotice("");
    setSelected({ ...faq });
  }

  async function saveFaq() {
    if (!selected) return;
    setSaving(true);
    setNotice("");

    const nextFaq: FaqItem = {
      question: selected.question.trim(),
      answer: selected.answer.trim(),
    };

    const nextFaqs =
      editingIndex !== null
        ? faqs.map((faq, index) => (index === editingIndex ? nextFaq : faq))
        : [...faqs, nextFaq];

    try {
      const response = await fetch("/api/admin/faqs", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ faqs: nextFaqs }),
      });
      if (response.status === 401) {
        await logout();
        return;
      }
      if (!response.ok) {
        const data = await response.json();
        setNotice(data.error || "Unable to save FAQ");
        setSaving(false);
        return;
      }

      const data = await response.json();
      setFaqs(data.faqs ?? nextFaqs);
      setSelected(null);
      setEditingIndex(null);
      setNotice(editingIndex !== null ? "FAQ updated successfully" : "FAQ added successfully");
    } catch {
      setNotice("Unable to save FAQ");
    } finally {
      setSaving(false);
    }
  }

  async function deleteFaq(index: number) {
    const faq = faqs[index];
    if (!faq) return;
    if (!window.confirm(`Delete "${faq.question}"?`)) return;

    const nextFaqs = faqs.filter((_, itemIndex) => itemIndex !== index);
    try {
      const response = await fetch("/api/admin/faqs", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ faqs: nextFaqs }),
      });
      if (response.status === 401) {
        await logout();
        return;
      }
      if (!response.ok) {
        setNotice("Unable to delete FAQ");
        return;
      }
      const data = await response.json();
      setFaqs(data.faqs ?? nextFaqs);
      setNotice("FAQ deleted");
    } catch {
      setNotice("Unable to delete FAQ");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#008C95] uppercase">
          Dashboard
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#10243A]">
          FAQs
        </h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Manage the questions shown on the public FAQ page.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#D7EEF2] bg-white p-5">
          <p className="text-xs font-bold text-[#64748B]">Total FAQs</p>
          <p className="mt-2 text-3xl font-black text-[#10243A]">
            {faqs.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#D7EEF2] bg-white p-5">
          <p className="text-xs font-bold text-[#64748B]">Showing</p>
          <p className="mt-2 text-3xl font-black text-[#008C95]">
            {filteredFaqs.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#D7EEF2] bg-white p-5">
          <p className="text-xs font-bold text-[#64748B]">Public page</p>
          <a
            href="/faq"
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm font-black text-[#008C95] hover:text-[#10243A]"
          >
            /faq
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-[24px] border border-[#D7EEF2] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#D7EEF2] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search FAQs"
              className="w-full rounded-xl border border-[#D7EEF2] py-3 pr-4 pl-10 text-sm outline-none focus:border-[#008C95]"
            />
          </div>
          <button
            type="button"
            onClick={openNewFaq}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#008C95] px-5 py-3 text-sm font-bold text-white hover:bg-[#10243A]"
          >
            <Plus className="h-4 w-4" />
            Add FAQ
          </button>
        </div>

        {notice && (
          <div className="mx-4 mt-4 flex items-center gap-2 rounded-xl border border-[#BCDFE4] bg-[#EEF8F9] px-4 py-3 text-sm font-bold text-[#008C95] sm:mx-5">
            <Check className="h-4 w-4" />
            {notice}
          </div>
        )}

        {loading ? (
          <div className="grid place-items-center px-5 py-16">
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#D7EEF2] border-t-[#008C95]" />
          </div>
        ) : filteredFaqs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-[#F7FBFC] text-[11px] font-bold tracking-wide text-[#64748B] uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3">#</th>
                  <th scope="col" className="px-5 py-3">Question</th>
                  <th scope="col" className="px-5 py-3">Answer</th>
                  <th scope="col" className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF8F9]">
                {filteredFaqs.map((faq) => {
                  const index = faqs.indexOf(faq);
                  return (
                    <tr key={`${index}-${faq.question}`} className="hover:bg-[#F7FBFC]">
                      <td className="px-5 py-4 font-mono text-xs text-[#64748B]">
                        {String(index + 1).padStart(2, "0")}
                      </td>
                      <th scope="row" className="max-w-xs px-5 py-4 align-top font-bold text-[#10243A]">
                        {faq.question}
                      </th>
                      <td className="max-w-xl px-5 py-4 align-top text-xs leading-relaxed text-[#64748B]">
                        {faq.answer}
                      </td>
                      <td className="px-5 py-4 align-top">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openEdit(index)}
                            className="grid h-9 w-9 place-items-center rounded-xl border border-[#D7EEF2] text-[#64748B] hover:border-[#80D6D0] hover:text-[#008C95]"
                            aria-label={`Edit ${faq.question}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteFaq(index)}
                            className="grid h-9 w-9 place-items-center rounded-xl border border-red-100 text-red-500 hover:bg-red-50"
                            aria-label={`Delete ${faq.question}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-14 text-center text-sm text-[#64748B]">
            {faqs.length === 0
              ? "No FAQs yet. Click “Add FAQ” to create your first question."
              : "No FAQs found."}
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[#10243A]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto rounded-[24px] bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D7EEF2] bg-white px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-bold text-[#008C95]">
                  {editingIndex !== null ? "Edit FAQ" : "New FAQ"}
                </p>
                <h2 className="mt-1 text-lg font-black text-[#10243A]">
                  {editingIndex !== null ? "Update question" : "Create question"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="grid h-9 w-9 place-items-center rounded-xl border border-[#D7EEF2] text-[#64748B]"
                aria-label="Close editor"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-5 px-5 py-6 sm:px-6">
              <label className="text-sm font-bold text-[#344054]">
                Question
                <input
                  value={selected.question}
                  onChange={(event) =>
                    setSelected({ ...selected, question: event.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-[#D7EEF2] px-4 py-3 text-sm font-normal outline-none focus:border-[#008C95]"
                />
              </label>
              <label className="text-sm font-bold text-[#344054]">
                Answer
                <textarea
                  value={selected.answer}
                  onChange={(event) =>
                    setSelected({ ...selected, answer: event.target.value })
                  }
                  rows={6}
                  className="mt-2 w-full resize-y rounded-xl border border-[#D7EEF2] px-4 py-3 text-sm leading-relaxed font-normal outline-none focus:border-[#008C95]"
                />
              </label>
            </div>

            <div className="sticky bottom-0 flex items-center justify-end gap-3 border-t border-[#D7EEF2] bg-white px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-xl border border-[#D7EEF2] px-5 py-3 text-sm font-bold text-[#64748B]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveFaq}
                disabled={
                  saving ||
                  !selected.question.trim() ||
                  !selected.answer.trim()
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#008C95] px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Check className="h-4 w-4" />
                {saving ? "Saving..." : "Save FAQ"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
