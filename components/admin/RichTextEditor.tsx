"use client";

import { useEffect, useRef } from "react";
import { Bold, Heading2, Heading3, Italic, List, ListOrdered, Underline } from "lucide-react";

const tools = [
  { label: "Bold", command: "bold", icon: Bold },
  { label: "Italic", command: "italic", icon: Italic },
  { label: "Underline", command: "underline", icon: Underline },
  { label: "Heading 2", command: "formatBlock:h2", icon: Heading2 },
  { label: "Heading 3", command: "formatBlock:h3", icon: Heading3 },
  { label: "Bulleted list", command: "insertUnorderedList", icon: List },
  { label: "Numbered list", command: "insertOrderedList", icon: ListOrdered },
];

export default function RichTextEditor({
  value,
  onChange,
  placeholder = "Write your content...",
  minHeight = "min-h-64",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: string;
}) {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const currentValue = editor.innerHTML;
    const expectedValue = value.trim();
    if (currentValue === expectedValue) return;

    if (/<[a-z][\s\S]*>/i.test(expectedValue)) {
      editor.innerHTML = expectedValue;
    } else {
      editor.innerText = value;
    }
  }, [value]);

  const runCommand = (command: string) => {
    editorRef.current?.focus();
    if (command.startsWith("formatBlock:")) {
      document.execCommand("formatBlock", false, command.split(":")[1]);
    } else {
      document.execCommand(command, false);
    }
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#D7EEF2] focus-within:border-[#008C95] focus-within:ring-2 focus-within:ring-[#008C95]/10">
      <div className="flex flex-wrap gap-1 border-b border-[#D7EEF2] bg-[#F7FBFC] p-2">
        {tools.map(({ label, command, icon: Icon }) => (
          <button
            key={label}
            type="button"
            title={label}
            aria-label={label}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => runCommand(command)}
            className="grid h-9 w-9 place-items-center rounded-lg text-[#64748B] transition hover:bg-white hover:text-[#008C95]"
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </div>
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        data-placeholder={placeholder}
        onInput={(event) => onChange(event.currentTarget.innerHTML)}
        className={`${minHeight} max-h-[560px] overflow-y-auto px-4 py-3 text-sm leading-7 text-[#344054] outline-none [&_h2]:my-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:my-3 [&_h3]:text-xl [&_h3]:font-bold [&_li]:ml-5 [&_ol]:list-decimal [&_p]:my-2 [&_ul]:list-disc [&_blockquote]:border-l-4 [&_blockquote]:border-[#80D6D0] [&_blockquote]:pl-4 [&_blockquote]:italic empty:before:text-[#98A2B3] empty:before:content-[attr(data-placeholder)]`}
      />
    </div>
  );
}
