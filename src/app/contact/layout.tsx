import React from "react";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Jahangir Abbas for freelance AI engineering, RAG pipeline development, LLM systems advisory, and full-stack web applications.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
