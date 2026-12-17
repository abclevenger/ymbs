import type { BlogPost } from "./types";
import { websiteAndCrmPosts } from "./posts-website-crm";
import { operationsAndMessagingPosts } from "./posts-coo-messaging";

/**
 * Articles added in the December 2026 SEO content expansion. Kept in focused
 * modules so `blogPosts.ts` stays readable as the archive grows.
 */
export const posts2026: BlogPost[] = [
  ...websiteAndCrmPosts,
  ...operationsAndMessagingPosts,
];
