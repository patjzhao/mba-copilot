'use client';

import { useState } from 'react';

const PREVIEW_LENGTH = 200;

/** A source passage: a short preview, with a button to read all of it. */
export default function SourceText({ text }: { text: string }) {
  const [showAll, setShowAll] = useState(false);
  const isLong = text.length > PREVIEW_LENGTH;

  return (
    <div className="border-l-2 border-columbia-300 pl-3 py-1 bg-white/50 rounded">
      <p className="text-xs text-slate-600 leading-relaxed italic whitespace-pre-wrap break-words">
        &ldquo;{isLong && !showAll ? `${text.substring(0, PREVIEW_LENGTH)}...` : text}&rdquo;
      </p>
      {isLong && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          aria-expanded={showAll}
          className="mt-1 text-xs font-medium text-columbia-600 hover:underline"
        >
          {showAll ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  );
}
