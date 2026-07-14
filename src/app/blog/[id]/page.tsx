import { Metadata } from "next";
import { notFound } from "next/navigation";

import { Navbar } from "@/components/layout/navbar";
import { SectionTransition } from "@/components/layout/section-transition";
import { Footer } from "@/components/layout/footer";
import { NuroneFooterSection } from "@/components/nurone-footer-section";
import { UnleashYourDreamSection } from "@/components/sections/unleash-your-dream";
import { FAQSection } from "@/components/sections/faq";
import { BlogArticleHero } from "@/components/blog/blog-article-hero";
import { BlogUpNext } from "@/components/blog/blog-upnext";
import {
  getPostById,
  getNextPostsById,
  getAllPostIds,
} from "@/sanity/lib/client";

/* ─── Static params ─────────────────────────────────────────────────────── */
export async function generateStaticParams() {
  const posts = await getAllPostIds();
  return posts
    .filter((p) => p.id != null)
    .map((p) => ({ id: String(p.id) }));
}

/* ─── Metadata ──────────────────────────────────────────────────────────── */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = await getPostById(Number(id));
  if (!post) return { title: "Article | Nurone" };
  return {
    title: `${post.title} | Nurone Blog`,
    description: post.desc,
  };
}

/* ─── Page ──────────────────────────────────────────────────────────────── */
export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostById(Number(id));

  if (!post) notFound();

  const nextPosts = await getNextPostsById(post.id);

  return (
    <>
      <Navbar alwaysVisible />

      <main style={{ background: "#000000" }}>
        {/* ── Section 1: Full-size article card (1090 × 1800) ── */}
        <BlogArticleHero post={post} />

        <SectionTransition from="#000000" to="#05050D" height={80} />

        {/* ── Section 2: FAQ (same as landing page) ── */}
        <FAQSection />

        <SectionTransition from="#05050D" to="#000000" height={80} />

        {/* ── Section 3: Up Next (1092 × 722, next 2 cards) ── */}
        <BlogUpNext posts={nextPosts} />

        <SectionTransition from="#000000" to="#000000" />

        {/* ── Section 4: Unleash Your Dream ── */}
        <UnleashYourDreamSection />

        <SectionTransition from="#000000" to="#000000" />
      </main>

      {/* ── Section 5: Footer ── */}
      <Footer />
      <SectionTransition from="#000000" to="#000000" />
      <NuroneFooterSection />
    </>
  );
}
