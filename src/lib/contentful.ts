import * as contentful from "contentful";
import type { NewsArticle } from "./news";

const spaceId = process.env.CONTENTFUL_SPACE_ID?.trim() || "";
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN?.trim() || "";

const client =
  spaceId && accessToken
    ? contentful.createClient({
      space: spaceId,
      accessToken,
    })
    : null;

const ALLOWED_IMAGE_HOSTS = new Set([
  "images.ctfassets.net",
  "images.eu.ctfassets.net",
]);

function normalizeContentfulImageUrl(rawUrl: unknown): string | undefined {
  if (typeof rawUrl !== "string" || !rawUrl.trim()) {
    return undefined;
  }
  const candidate = rawUrl.startsWith("//") ? `https:${rawUrl}` : rawUrl;
  try {
    const parsed = new URL(candidate);
    if (
      parsed.protocol !== "https:" ||
      !ALLOWED_IMAGE_HOSTS.has(parsed.hostname)
    ) {
      return undefined;
    }
    return parsed.toString();
  } catch {
    return undefined;
  }
}

interface ContentfulGenericFields {
  slug?: string;
  title?: string;
  date?: string;
  category?: string;
  excerpt?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  content?: any;
  image?: {
    fields?: {
      file?: {
        url?: string;
      };
    };
  };
}

function mapEntryToArticle(fields: ContentfulGenericFields): NewsArticle {
  return {
    slug: String(fields.slug || ""),
    title: String(fields.title || ""),
    date: String(fields.date || ""),
    category: String(fields.category || "Announcement"),
    excerpt: String(fields.excerpt || ""),
    content: fields.content ?? "",
    image: normalizeContentfulImageUrl(fields.image?.fields?.file?.url),
  };
}

export async function fetchNewsArticles(): Promise<NewsArticle[]> {
  if (!client) {
    return [];
  }
  try {
    const entries = await client.getEntries({
      content_type: "genericContent",
      order: ["-fields.date"],
    });
    return entries.items
      .map((item) =>
        mapEntryToArticle(item.fields as unknown as ContentfulGenericFields)
      )
      .filter((article) => Boolean(article.slug && article.title));
  } catch (error) {
    console.error("Error fetching articles from Contentful:", error);
    return [];
  }
}

export async function fetchArticleBySlug(
  slug: string
): Promise<NewsArticle | undefined> {
  if (!client || typeof slug !== "string" || !slug.trim() || slug.length > 200) {
    return undefined;
  }
  try {
    const entries = await client.getEntries({
      content_type: "genericContent",
      "fields.slug": slug.trim(),
      limit: 1,
    });

    if (entries.items.length === 0) return undefined;

    const mapped = mapEntryToArticle(
      entries.items[0].fields as unknown as ContentfulGenericFields
    );
    return mapped.slug && mapped.title ? mapped : undefined;
  } catch (error) {
    console.error("Error fetching article from Contentful:", error);
    return undefined;
  }
}
