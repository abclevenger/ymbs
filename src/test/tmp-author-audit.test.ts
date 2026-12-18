import { it } from "vitest";
import { blogPosts, getPostAuthor } from "@/lib/blogPosts";
it("probe", () => {
  const p = blogPosts.find((x) => x.slug === "when-to-hire-fractional-coo")!;
  console.log("PROBE", JSON.stringify({ author: p.author, approved: p.authorApproved, rendered: getPostAuthor(p) }));
  const approved = blogPosts.filter((x) => x.authorApproved === true);
  console.log("APPROVED_SAMPLE", JSON.stringify(approved.slice(0,3).map(x=>({s:x.slug,a:x.author,r:getPostAuthor(x)}))));
});
