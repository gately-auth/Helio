import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArticlePageWrapper } from '@/components/ArticlePageWrapper';
import { helpCenterConfig } from '@/data/config';
import {
  getArticles,
  getCategories,
  getFolders,
  getArticleBySlug,
} from '@/lib/localData';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = getArticles();
  return articles
    .filter((a) => a.is_published)
    .map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: `${article.title} — ${helpCenterConfig.portal_name}`,
    description: article.excerpt ?? helpCenterConfig.meta_description,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || !article.is_published) notFound();

  const articles = getArticles();
  const categories = getCategories();
  const folders = getFolders();

  return (
    <ArticlePageWrapper
      article={article}
      config={helpCenterConfig}
      articles={articles}
      categories={categories}
      folders={folders}
    />
  );
}
