import { notFound } from "next/navigation";
import BlogDetail from "@/components/blog/BlogDetail";
import { getBlogPost, getBlogPosts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: { slug: string } }) {
  const posts = await getBlogPosts();
  const post = await getBlogPost(params.slug);
  if (!post) notFound();
  return <BlogDetail post={post} posts={posts} />;
}
