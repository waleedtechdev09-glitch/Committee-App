import BlogForm from "@/components/admin/BlogForm";
import { EMPTY_POST } from "@/lib/blog-form";
import { getBlogCategories } from "@/lib/blog-db";

export const dynamic = "force-dynamic";

export default async function NewPostPage() {
  const categories = await getBlogCategories();
  return <BlogForm initial={{ ...EMPTY_POST, category: categories[0] ?? EMPTY_POST.category }} categories={categories} />;
}
