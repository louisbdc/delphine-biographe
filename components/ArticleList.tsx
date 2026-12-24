import Link from "next/link";
import { ARTICLE_GROUPS, articles, type ArticleGroup } from "@/lib/articles";

interface ArticleListProps {
  group: ArticleGroup;
  exclude?: string[]; // slugs déjà liés sur la page
}

// Maillage du cocon : tous les articles d'une rubrique, sauf ceux que la page lie déjà.
export default function ArticleList({ group, exclude = [] }: ArticleListProps) {
  const title = ARTICLE_GROUPS.find(({ id }) => id === group)?.title;
  const others = articles.filter((article) => article.group === group && !exclude.includes(article.slug));
  if (others.length === 0) return null;

  return (
    <nav aria-label={`Rubrique ${title}`} className="section">
      <div className="wrap-read">
        <h2 className="mb-6 font-serif text-2xl font-medium text-ink">{title}</h2>
        <ul className="grid gap-x-10 gap-y-4 text-lg md:grid-cols-2">
          {others.map(({ slug, title: label }) => (
            <li key={slug}>
              <Link href={`/conseils/${slug}`} className="link">{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
