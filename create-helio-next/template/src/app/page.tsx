import { HelpCenterHome } from '@/components/HelpCenterHome';
import { helpCenterConfig } from '@/data/config';
import { getArticles, getCategories, getFaqs, getFolders } from '@/lib/localData';

export default function HomePage() {
  const config = helpCenterConfig;
  const articles = getArticles();
  const categories = getCategories();
  const faqs = getFaqs();
  const folders = getFolders();

  return (
    <HelpCenterHome
      config={config}
      articles={articles}
      categories={categories}
      faqs={faqs}
      folders={folders}
    />
  );
}
