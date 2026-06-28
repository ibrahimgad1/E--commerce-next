"use client";

import { useState } from "react";

export default function ExpandableDescription({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > 80;
  const displayed = expanded || !isLong ? text : text.slice(0, 80) + "...";

  return (
    <p className="text-xs text-gray-500 leading-relaxed">
      {displayed}
      {isLong && (
        <button
          onClick={() => setExpanded((e) => !e)}
          className="ml-1 text-indigo-500 hover:underline font-medium"
        >
          {expanded ? "see less" : "see more"}
        </button>
      )}
    </p>
  );
}