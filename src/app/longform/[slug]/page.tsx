import { notFound } from "next/navigation";
import { LongformDetailPage } from "@/features/longform/components/longform-detail-page";
import { getLongformSeries } from "@/features/longform/data/mock-longforms";

export default async function LongformPage({ params }: PageProps<"/longform/[slug]">) {
  const { slug } = await params;
  const series = getLongformSeries(slug);

  if (!series) notFound();

  return <LongformDetailPage series={series} />;
}
