import Link from "next/link";
import { PlayIcon } from "./icons";
import type { ContentItem } from "@/features/home/types";

type ContentCardProps = {
  item: ContentItem;
  rank?: number;
};

export function ContentCard({ item, rank }: ContentCardProps) {
  const card = (
    <div className="block w-full overflow-hidden rounded-md bg-nf-surface text-left ring-white transition duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black focus-visible:ring-2">
      <div className={`relative aspect-video overflow-hidden bg-gradient-to-br ${item.palette}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_28%,rgba(255,255,255,.22),transparent_25%),linear-gradient(115deg,transparent_35%,rgba(0,0,0,.46)_36%,transparent_38%)]" />
        <span className="absolute bottom-3 right-4 text-2xl font-black tracking-[.18em] text-white/55 sm:text-3xl">{item.artwork}</span>
        {rank && <span className="absolute -bottom-5 left-2 text-8xl font-black leading-none text-white/15 [-webkit-text-stroke:1px_rgba(255,255,255,.4)]">{rank}</span>}
        <span className="absolute right-3 top-3 rounded bg-black/75 px-2 py-1 text-[10px] font-bold uppercase tracking-wider">{item.meta}</span>
        <span className="absolute inset-0 grid place-items-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"><span className="grid size-11 place-items-center rounded-full bg-white text-black"><PlayIcon className="size-5" /></span></span>
      </div>
      <div className="space-y-2 p-3.5">
        <div className="flex items-start justify-between gap-3"><h3 className="truncate font-semibold">{item.title}</h3><span className="shrink-0 border border-white/25 px-1.5 py-0.5 text-[10px] text-nf-muted">{item.rating}</span></div>
        <div className="flex items-center gap-2 text-xs"><span className="font-bold text-nf-red">{item.type}</span><span className="text-nf-subtle">•</span><span className="truncate text-nf-muted">{item.tags.join(" · ")}</span></div>
      </div>
    </div>
  );

  return <article className="group relative min-w-[76vw] snap-start sm:min-w-[310px] lg:min-w-[340px]">{item.type === "Longform" ? <Link href={`/longform/${item.id}`} aria-label={`View ${item.title} details`}>{card}</Link> : <button className="w-full" aria-label={`View ${item.title} details`}>{card}</button>}</article>;
}
