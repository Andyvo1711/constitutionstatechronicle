import type { Metadata } from "next";
import type { ReactNode } from "react";

const SITE = "https://www.constitutionalstatechronicle.info";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return { alternates: { canonical: `${SITE}/article/${slug}` } };
}

export default function ArticleLayout({ children }: { children: ReactNode }) {
  return children;
}
