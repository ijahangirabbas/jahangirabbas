import type { Metadata } from "next";

export const SITE_URL = "https://www.jahangirabbas.com";
export const SITE_NAME = "Jahangir Abbas";
export const SITE_ALTERNATE_NAME = "Jahangir Abbas Munnan";
export const SITE_JOB_TITLE = "AI Engineer & Full-Stack Developer";
export const TWITTER_HANDLE = "@Wella_Insan";
export const DEFAULT_TITLE = `${SITE_NAME} — ${SITE_JOB_TITLE}`;
export const DEFAULT_DESCRIPTION =
  "Jahangir Abbas is an AI Engineer and Full-Stack Developer from Lahore, Pakistan. He builds RAG pipelines, LLM systems, Next.js applications, and production AI software.";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: DEFAULT_TITLE,
} as const;

export const PROFILE_LINKS = {
  github: "https://github.com/ijahangirabbas",
  linkedin: "https://www.linkedin.com/in/jahangirabbas",
  twitter: "https://x.com/Wella_Insan",
  freelancer: "https://www.freelancer.com/u/ijahangirabbas",
} as const;

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") {
    return SITE_URL;
  }

  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = absoluteTitle ? title : `${title} — ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      creator: TWITTER_HANDLE,
      images: [OG_IMAGE.url],
    },
  };
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.png`,
  jobTitle: SITE_JOB_TITLE,
  description: DEFAULT_DESCRIPTION,
  email: "mailto:hello@thejeemlabs.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "PUCIT (University of the Punjab)",
    url: "https://pu.edu.pk",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
  },
  knowsAbout: [
    "Generative AI",
    "RAG",
    "LLMs",
    "TypeScript",
    "Node.js",
    "Python",
    "Artificial Intelligence",
    "Retrieval-Augmented Generation",
    "Large Language Models",
    "Full-Stack Web Development",
    "Next.js",
    "RAG Pipelines",
    "Vector Databases",
    "AI Agents",
    "Prompt Engineering",
  ],
  sameAs: [
    PROFILE_LINKS.github,
    PROFILE_LINKS.linkedin,
    PROFILE_LINKS.twitter,
    PROFILE_LINKS.freelancer,
  ],
};
