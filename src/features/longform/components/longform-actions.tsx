"use client";

import { useState } from "react";
import { InfoIcon, PlayIcon } from "@/components/ui/icons";

export function LongformActions() {
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-3">
        <button onClick={() => setNotice("Playback will be available when video delivery is connected.")} className="inline-flex items-center gap-2 rounded bg-nf-red px-6 py-3 font-bold transition hover:-translate-y-0.5 hover:bg-nf-red-hover"><PlayIcon className="size-5" />Play episode 1</button>
        <button onClick={() => setNotice("Continue watching is a visual placeholder in this prototype.")} className="inline-flex items-center gap-2 rounded border border-white/15 bg-white/10 px-6 py-3 font-bold transition hover:bg-white/20"><InfoIcon className="size-5" />Continue watching</button>
      </div>
      {notice && <p className="mt-3 text-sm text-nf-muted" role="status">{notice}</p>}
    </div>
  );
}
