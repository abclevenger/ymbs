import type { BlogPost } from "./types";
import { contentToPlainText } from "./contentBlocks";

/** Average adult reading speed used for the estimate. */
const WORDS_PER_MINUTE = 220;

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

/**
 * Estimated reading time for an article body. Derived from the actual copy so
 * the label stays accurate as articles are expanded.
 */
export function estimateReadTime(content: string[]): string {
  const words = countWords(contentToPlainText(content));
  const minutes = Math.max(3, Math.round(words / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}

/** Word count of the article body, excluding headings markup. */
export function countArticleWords(content: string[]): number {
  return countWords(contentToPlainText(content));
}

/** Display reading time: authored value wins, otherwise the estimate. */
export function getPostReadTime(post: BlogPost): string {
  return post.readTime ?? estimateReadTime(post.content);
}
