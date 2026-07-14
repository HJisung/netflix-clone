import Link from "next/link";
import { Header } from "@/components/layout/header";
import { ContentCard } from "@/components/ui/content-card";
import { ArrowIcon, PlayIcon } from "@/components/ui/icons";
import { longformSeries } from "../data/mock-longforms";
import type { LongformSeries } from "../types";
import { LongformActions } from "./longform-actions";

function toContentItem(series: LongformSeries) {
  return { id: series.slug, title: series.title, type: "Longform" as const, meta: series.runtime, rating: series.rating, tags: series.tags, palette: series.palette, artwork: series.artwork };
}

export function LongformDetailPage({ series }: { series: LongformSeries }) {
  const episodes = series.seasons[0].episodes;
  const related = longformSeries.filter((item) => item.slug !== series.slug).map(toContentItem);

  return (
    <main className="min-h-screen bg-black">
      <Header active="Longform" />
      <section className="relative isolate min-h-[680px] overflow-hidden pt-16 sm:min-h-[760px] sm:pt-[72px]">
        <div className={`absolute inset-0 bg-gradient-to-br ${series.palette}`} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_27%,rgba(255,255,255,.24),transparent_13%),linear-gradient(90deg,rgba(0,0,0,.96)_0%,rgba(0,0,0,.72)_42%,rgba(0,0,0,.16)_82%),linear-gradient(0deg,#000_0%,transparent_36%)]" />
        <div className="absolute right-[7%] top-[24%] select-none text-[clamp(5rem,18vw,16rem)] font-black tracking-[-.1em] text-white/15">{series.artwork}</div>
        <div className="relative mx-auto flex min-h-[610px] max-w-[1600px] items-center px-5 pb-20 pt-24 sm:min-h-[688px] sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <Link href="/" className="inline-flex items-center gap-1 text-sm text-nf-muted transition hover:text-white"><ArrowIcon className="size-4 rotate-180" /> Back to home</Link>
            <p className="mt-8 text-xs font-bold tracking-[.24em] text-white/75">{series.eyebrow}</p>
            <h1 className="mt-4 text-[clamp(3rem,8vw,7rem)] font-black leading-[.84] tracking-[-.07em]">{series.title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold"><span className="text-emerald-400">98% match</span><span>{series.year}</span><span className="border border-white/30 px-1.5 py-0.5 text-xs">{series.rating}</span><span>{series.runtime}</span><span>4K</span></div>
            <p className="mt-5 max-w-xl text-sm leading-6 text-white/80 sm:text-base sm:leading-7">{series.description}</p>
            <p className="mt-5 text-sm text-nf-muted"><span className="text-white">Genres:</span> {series.genres.join(" · ")}</p>
            <LongformActions />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-5 pb-20 sm:px-8 lg:px-12">
        <section className="grid gap-8 border-b border-white/10 py-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(250px,.75fr)]">
          <div><h2 className="text-2xl font-bold">About {series.title}</h2><p className="mt-4 max-w-3xl leading-7 text-nf-muted">{series.description}</p></div>
          <dl className="space-y-3 text-sm leading-6"><div><dt className="inline text-nf-subtle">Creator: </dt><dd className="inline text-nf-muted">{series.creator}</dd></div><div><dt className="inline text-nf-subtle">Featuring: </dt><dd className="inline text-nf-muted">{series.cast}</dd></div><div><dt className="inline text-nf-subtle">Tags: </dt><dd className="inline text-nf-muted">{series.tags.join(", ")}</dd></div></dl>
        </section>

        <section className="py-12">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold text-nf-muted">Episodes</p><h2 className="mt-1 text-2xl font-bold">{series.seasons[0].label}</h2></div><button className="rounded border border-white/20 px-4 py-2 text-sm font-semibold transition hover:border-white">{series.seasons[0].label}</button></div>
          <ol className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {episodes.map((episode) => <li key={episode.id} className="grid gap-4 py-5 sm:grid-cols-[2rem_minmax(180px,280px)_1fr] sm:items-center"><span className="text-lg text-nf-muted">{episode.number}</span><div className={`relative aspect-video overflow-hidden rounded bg-gradient-to-br ${episode.palette}`}><span className="absolute bottom-3 right-3 text-xl font-black tracking-[.14em] text-white/60">{episode.artwork}</span><span className="absolute inset-0 grid place-items-center"><span className="grid size-10 place-items-center rounded-full bg-black/60 text-white"><PlayIcon className="size-5" /></span></span></div><div><div className="flex flex-wrap items-baseline justify-between gap-x-3"><h3 className="font-bold">{episode.title}</h3><span className="text-sm text-nf-muted">{episode.duration}</span></div><p className="mt-2 max-w-2xl text-sm leading-6 text-nf-muted">{episode.description}</p><button disabled className="mt-3 text-xs font-bold text-white/45" aria-label={`Playback unavailable for ${episode.title}`}>Playback coming soon</button></div></li>)}
          </ol>
        </section>

        <section className="py-6"><h2 className="text-2xl font-bold">More like this</h2><div className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-5 sm:gap-4">{related.map((item) => <ContentCard key={item.id} item={item} />)}</div></section>
      </div>
    </main>
  );
}
