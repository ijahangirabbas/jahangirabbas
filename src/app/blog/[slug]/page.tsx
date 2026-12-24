import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/features/portfolio/data/blog";
import { pageMetadata } from "@/lib/site";
import { ARTICLE_PROSE, SITE_CONTAINER } from "@/lib/layout";
import { MarkdownContent } from "@/lib/markdown";
import { ArrowLeft, Clock, Calendar } from "lucide-react";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className={SITE_CONTAINER}>
      <div className="screen-line-bottom border-x border-line px-4 py-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-mono"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to Articles</span>
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground">
          <span className="border border-line px-2 py-0.5">{post.category}</span>
          <span className="flex items-center gap-1">
            <Calendar className="size-3.5" />
            {post.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="mt-3 font-heading text-3xl font-medium tracking-tight text-foreground">
          {post.title}
        </h1>
        <p className="mt-1 text-sm font-medium text-muted-foreground font-mono">{post.subtitle}</p>
      </div>

      <article className="screen-line-bottom border-x border-line px-4 py-6">
        <div className={ARTICLE_PROSE}>
          <MarkdownContent content={post.content} />
        </div>
      </article>
    </div>
  );
}
