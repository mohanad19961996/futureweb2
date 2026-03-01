'use client';

import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { useArticles } from '@/hooks/useArticles';
import { IconPlus, IconEdit, IconTrash } from '@/components/icons';

export default function DashboardArticlesList({ locale, dict }) {
  const t = dict.dashboard;
  const { articles, loaded, deleteArticle } = useArticles();

  function handleDelete(id) {
    if (window.confirm(t.confirmDelete)) {
      deleteArticle(id);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>{t.articles}</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>{t.manageArticles}</p>
        </div>
        <Button href={`/${locale}/dashboard/articles/new`} size="sm">
          <span className="flex items-center gap-2">
            <IconPlus className="w-4 h-4" />
            {t.addArticle}
          </span>
        </Button>
      </div>

      {/* Table */}
      {!loaded ? (
        <div className="rounded-2xl border p-12 text-center" style={{ backgroundColor: 'var(--color-bg-elevated)', borderColor: 'var(--color-border)' }}>
          <div className="w-8 h-8 mx-auto border-3 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'var(--color-primary)', borderTopColor: 'transparent' }} />
        </div>
      ) : articles.length === 0 ? (
        <div
          className="rounded-2xl border p-12 text-center"
          style={{ backgroundColor: 'var(--color-bg-elevated)', borderColor: 'var(--color-border)' }}
        >
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-muted)' }}>{t.noArticlesYet}</p>
          <Button href={`/${locale}/dashboard/articles/new`} size="sm">
            <span className="flex items-center gap-2">
              <IconPlus className="w-4 h-4" />
              {t.addArticle}
            </span>
          </Button>
        </div>
      ) : (
        <div
          className="rounded-2xl border overflow-hidden"
          style={{ backgroundColor: 'var(--color-bg-elevated)', borderColor: 'var(--color-border)' }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                  <th className="text-start px-4 py-3 font-semibold" style={{ color: 'var(--color-text-secondary)' }}>{t.articleTitle}</th>
                  <th className="text-start px-4 py-3 font-semibold hidden sm:table-cell" style={{ color: 'var(--color-text-secondary)' }}>{t.articleCategory}</th>
                  <th className="text-start px-4 py-3 font-semibold" style={{ color: 'var(--color-text-secondary)' }}>{t.articleStatus}</th>
                  <th className="text-start px-4 py-3 font-semibold hidden md:table-cell" style={{ color: 'var(--color-text-secondary)' }}>{t.articleDate || dict.dashboard.lastUpdated}</th>
                  <th className="text-end px-4 py-3 font-semibold" style={{ color: 'var(--color-text-secondary)' }}>{dict.dashboard.actions}</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((article) => {
                  const data = article[locale] || article.en;
                  return (
                    <tr key={article.id} className="border-t" style={{ borderColor: 'var(--color-border)' }}>
                      <td className="px-4 py-3">
                        <span className="font-medium" style={{ color: 'var(--color-text)' }}>{data.title}</span>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <Badge variant="secondary">{data.category}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={article.status === 'published' ? 'primary' : 'secondary'}>
                          {article.status === 'published' ? dict.dashboard.published : dict.dashboard.draft}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell" style={{ color: 'var(--color-text-muted)' }}>
                        {data.date}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/${locale}/dashboard/articles/${article.id}/edit`}
                            className="p-2 rounded-lg transition-colors hover:bg-[var(--color-bg-tertiary)]"
                            style={{ color: 'var(--color-text-secondary)' }}
                            title={t.editArticle}
                          >
                            <IconEdit className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(article.id)}
                            className="p-2 rounded-lg transition-colors hover:bg-[var(--color-bg-tertiary)] cursor-pointer"
                            style={{ color: 'var(--color-error)' }}
                            title={t.deleteArticle}
                          >
                            <IconTrash className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
