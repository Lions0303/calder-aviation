import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = title === SITE_NAME ? `${SITE_NAME} · Global Aircraft Acquisitions & Advisory` : `${title} · ${SITE_NAME}`;
  return {
    title: title === SITE_NAME ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
