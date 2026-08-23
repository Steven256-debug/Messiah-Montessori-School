import * as contentful from 'contentful';
import { NewsArticle } from './news';

const client = contentful.createClient({
  space: process.env.CONTENTFUL_SPACE_ID || '',
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN || '',
});

export async function fetchNewsArticles(): Promise<NewsArticle[]> {
  try {
    const entries = await client.getEntries({ content_type: 'genericContent', order: ['-fields.date'] });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return entries.items.map((item: any) => ({
      slug: item.fields.slug,
      title: item.fields.title,
      date: item.fields.date,
      category: item.fields.category,
      excerpt: item.fields.excerpt,
      content: item.fields.content,
      image: item.fields.image?.fields?.file?.url ? `https:${item.fields.image.fields.file.url}` : undefined,
    }));
  } catch (error) {
    console.error('Error fetching articles from Contentful:', error);
    // Fallback to empty array if keys are missing or invalid
    return [];
  }
}

export async function fetchArticleBySlug(slug: string): Promise<NewsArticle | undefined> {
  try {
    const entries = await client.getEntries({ 
      content_type: 'genericContent', 
      'fields.slug': slug,
      limit: 1 
    });
    
    if (entries.items.length === 0) return undefined;
    
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const item: any = entries.items[0];
    return {
      slug: item.fields.slug,
      title: item.fields.title,
      date: item.fields.date,
      category: item.fields.category,
      excerpt: item.fields.excerpt,
      content: item.fields.content,
      image: item.fields.image?.fields?.file?.url ? `https:${item.fields.image.fields.file.url}` : undefined,
    };
  } catch (error) {
    console.error('Error fetching article from Contentful:', error);
    return undefined;
  }
}
