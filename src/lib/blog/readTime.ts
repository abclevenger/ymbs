import type { BlogPost } from "./types";
import { contentToPlainText } from "./contentBlocks";

/**
 * Average adult reading speed. One value site-wide so article cards, detail
 * pages and featured sections can never disagree.
 */
export const WORDS_PER_MINUTE = 225;

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

/**
 * Estimated reading time for an article body. Always derived from the actual
 * copy — there is no authored override, so the label cannot drift out of sync
 * when an article is expanded.
 */
export function estimateReadTime(content: string[]): string {
  const words = countWords(contentToPlainText(content));
  const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}

/** Word count of the article body, excluding heading markup. */
export function countArticleWords(content: string[]): number {
  return countWords(contentToPlainText(content));
}

/** Display reading time for an article. */
export function getPostReadTime(post: BlogPost): string {
  return estimateReadTime(post.content);
}
