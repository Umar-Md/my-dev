import { notFound } from "next/navigation";
import { sections } from "@/data/sections";
import { LibraryView } from "@/features/library/library-view";
export const dynamicParams = false;

export function generateStaticParams() {
  return sections.map((s) => ({ section: s.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  return {
    title:
      sections.find((s) => s.slug === section)?.title || "Resource library",
  };
}
export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const data = sections.find((s) => s.slug === section);
  if (!data) notFound();
  return <LibraryView section={data} />;
}
