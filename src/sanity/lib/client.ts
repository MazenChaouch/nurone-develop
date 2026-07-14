import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

// ---------------------------------------------------------------------------
// Base Sanity client
// ---------------------------------------------------------------------------
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === "production", // Skip CDN during development for fresher data
  perspective: "published",
});



/**
 * Helper for fetching data server-side with draft preview support.
 * Pass `{ token }` when you need to fetch draft content.
 */
export function getClient(preview?: { token: string }) {
  if (preview) {
    if (!preview.token) {
      throw new Error("You must provide a token to preview drafts");
    }
    return createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      token: preview.token,
      perspective: "previewDrafts",
    });
  }
  return client;
}

// ---------------------------------------------------------------------------
// Data fetchers — all queries live here, colocated with the client they use.
// ---------------------------------------------------------------------------

/** Fetch all published posts, ordered newest-first. */
export async function getPosts() {
  const query = `*[_type == "post"] | order(publishedAt desc){
    id,
    _id,
    title,
    "slug": slug.current,
    "imageUrl": mainImage.asset->url,
    desc,
    "category": category->title,
    date,
    publishedAt,
    readTime,
    thumb
  }`;

  return client.fetch(query, {}, { next: { revalidate: 60 } });
}

/** Fetch a single post */
export async function getPostBySlug(slug: string) {
  return client.fetch(
    `*[_type == "post" && slug.current == $slug][0]{
      id,
      _id,
      title,
      "slug": slug.current,
      desc,
      date,
      publishedAt,
      readTime,
      thumb,
      "imageUrl": mainImage.asset->url,
      "imageAlt": mainImage.alt,
      "category": category->title,
      author->{name, "imageUrl": image.asset->url},
      "content": contentSections,
      tableOfContents
    }`,
    { slug },
    { next: { revalidate: 60 } }
  );
}

/** Fetch the N most-recent posts */
export async function getLatestPosts(limit: number = 2, excludeSlug?: string) {
  const query = excludeSlug
    ? `*[_type == "post" && slug.current != $excludeSlug] | order(publishedAt desc)[0...$limit]{
        id,
        _id,
        title,
        "slug": slug.current,
        "imageUrl": mainImage.asset->url,
        desc,
        "category": category->title,
        date,
        publishedAt,
        readTime,
        thumb
      }`
    : `*[_type == "post"] | order(publishedAt desc)[0...$limit]{
        id,
        _id,
        title,
        "slug": slug.current,
        "imageUrl": mainImage.asset->url,
        desc,
        "category": category->title,
        date,
        publishedAt,
        readTime,
        thumb
      }`;

  return client.fetch(
    query,
    { limit, excludeSlug: excludeSlug ?? "" },
    { next: { revalidate: 60 } }
  );
}

/** Fetch a single post by its numeric id field */
export async function getPostById(id: number) {
  return client.fetch(
    `*[_type == "post" && id == $id][0]{
      id,
      _id,
      title,
      "slug": slug.current,
      desc,
      date,
      publishedAt,
      readTime,
      thumb,
      "imageUrl": mainImage.asset->url,
      "imageAlt": mainImage.alt,
      "category": category->title,
      author->{name, "imageUrl": image.asset->url},
      "content": contentSections,
      tableOfContents
    }`,
    { id },
    { next: { revalidate: 60 } }
  );
}

/** Fetch all post ids for generateStaticParams */
export async function getAllPostIds(): Promise<{ id: number }[]> {
  return client.fetch(
    `*[_type == "post" && defined(id)]{ id }`,
    {},
    { next: { revalidate: 60 } }
  );
}

/** Fetch the 2 posts that come after the given id (for "Up Next") */
export async function getNextPostsById(currentId: number) {
  // Get all posts ordered by id, then pick the 2 after the current one (wrapping around)
  const allPosts = await client.fetch(
    `*[_type == "post"] | order(id asc){
      id,
      _id,
      title,
      "slug": slug.current,
      "imageUrl": mainImage.asset->url,
      desc,
      "category": category->title,
      date,
      readTime,
      thumb
    }`,
    {},
    { next: { revalidate: 60 } }
  );

  if (!allPosts || allPosts.length === 0) return [];

  const idx = allPosts.findIndex((p: any) => p.id === currentId);
  if (idx === -1) return allPosts.slice(0, 2);

  const a = allPosts[(idx + 1) % allPosts.length];
  const b = allPosts[(idx + 2) % allPosts.length];
  return [a, b];
}