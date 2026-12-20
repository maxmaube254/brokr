import BlogList from "@/components/blog/BlogList";
import { getBlogPosts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const posts = await getBlogPosts();
  return <BlogList posts={posts} />;
}
