import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CategoryPageWrapper } from '@/components/CategoryPageWrapper';
import { helpCenterConfig } from '@/data/config';
import { getArticles, getCategories, getFolders } from '@/lib/localData';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const categories = getCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: `${category.name} — ${helpCenterConfig.portal_name}`,
    description: category.description ?? helpCenterConfig.meta_description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const categories = getCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const articles = getArticles();
  const folders = getFolders();

  return (
    <CategoryPageWrapper
      category={category}
      config={helpCenterConfig}
      articles={articles}
      categories={categories}
      folders={folders}
    />
  );
}
