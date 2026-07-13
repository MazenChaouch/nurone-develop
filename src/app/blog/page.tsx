import { Metadata } from "next";

import { Navbar } from "@/components/layout/navbar";
import { SetNavbarHeight } from "@/components/layout/set-navbar-height";

import { SectionTransition } from "@/components/layout/section-transition";
import { Footer } from "@/components/layout/footer";
import { NuroneFooterSection } from "@/components/nurone-footer-section";
import { UnleashYourDreamSection } from "@/components/sections/unleash-your-dream";
import { BlogHero } from "@/components/blog/blog-hero";
import { getPosts } from "@/sanity/lib/client";

export const metadata: Metadata = {
  title: "Blog & Insights | Nurone",
  description:
    "Explore our latest articles on technology, AI, and product strategy.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      {/* Navbar with alwaysVisible — no intro gate on the blog page */}
      <Navbar alwaysVisible />
      <SetNavbarHeight />

      <main className="relative">
        {/* Background glow — matches landing page hero */}
        <div
          className="overflow-hidden"
          style={{
            display: "flex",
            width: "100%",
            maxWidth: "1440px",
            padding: "0 80px 0 80px",
            flexDirection: "column",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: "10px",
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            pointerEvents: "none",
            zIndex: 10,
          }}
        >
          <img
            src="/img/Group 698 (1) 1 (1).png"
            alt=""
            style={{ width: "100%", height: "auto" }}
          />
        </div>
        {/* Hero banner + subscribe + content */}
        <BlogHero posts={posts} />
      </main>

      {/* Exact same structure as landing page from here down */}
      <SectionTransition from="#000000" to="#000000" />
      <UnleashYourDreamSection />
      <SectionTransition from="#000000" to="#000000" />
      <Footer />
      <SectionTransition from="#000000" to="#000000" />
      <NuroneFooterSection />
    </>
  );
}
