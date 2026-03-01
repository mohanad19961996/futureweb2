'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Input, { Textarea } from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useArticles } from '@/hooks/useArticles';
import { ARTICLE_CATEGORIES } from '@/content/articles/articles';
import { IconPlus, IconTrash } from '@/components/icons';

const emptyLocale = () => ({
  title: '',
  excerpt: '',
  category: 'JavaScript',
  date: '',
  readTime: 5,
  content: [{ heading: '', text: '' }],
});

export default function ArticleForm({ locale, dict, articleId, mode }) {
  const router = useRouter();
  const t = dict.dashboard;
  const { articles, getArticle, createArticle, updateArticle } = useArticles();

  const existing = mode === 'edit' ? getArticle(articleId) : null;

  const [activeTab, setActiveTab] = useState(locale === 'ar' ? 'ar' : 'en');
  const [imageUrl, setImageUrl] = useState(existing?.imageUrl || '');
  const [status, setStatus] = useState(existing?.status || 'published');
  const [ar, setAr] = useState(existing?.ar || emptyLocale());
  const [en, setEn] = useState(existing?.en || emptyLocale());

  const localeData = activeTab === 'ar' ? ar : en;
  const setLocaleData = activeTab === 'ar' ? setAr : setEn;

  function updateField(field, value) {
    setLocaleData((prev) => ({ ...prev, [field]: value }));
  }

  function updateContentSection(index, field, value) {
    setLocaleData((prev) => {
      const content = [...prev.content];
      content[index] = { ...content[index], [field]: value };
      return { ...prev, content };
    });
  }

  function addSection() {
    setLocaleData((prev) => ({
      ...prev,
      content: [...prev.content, { heading: '', text: '' }],
    }));
  }

  function removeSection(index) {
    setLocaleData((prev) => ({
      ...prev,
      content: prev.content.filter((_, i) => i !== index),
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const now = new Date();
    const dateStr = locale === 'ar'
      ? now.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' })
      : now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    const arData = { ...ar, date: ar.date || dateStr, readTime: Number(ar.readTime) || 5 };
    const enData = { ...en, date: en.date || dateStr, readTime: Number(en.readTime) || 5 };

    if (mode === 'edit' && articleId) {
      updateArticle(articleId, { imageUrl, status, ar: arData, en: enData });
    } else {
      createArticle({ imageUrl, status, ar: arData, en: enData });
    }
    router.push(`/${locale}/dashboard/articles`);
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-xl font-bold mb-6" style={{ color: 'var(--color-text)' }}>
        {mode === 'edit' ? t.editArticle : t.addArticle}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Locale tabs */}
        <div className="flex gap-1 p-1 rounded-xl w-fit" style={{ backgroundColor: 'var(--color-bg-tertiary)' }}>
          {['ar', 'en'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
              style={{
                backgroundColor: activeTab === tab ? 'var(--color-bg-elevated)' : 'transparent',
                color: activeTab === tab ? 'var(--color-text)' : 'var(--color-text-muted)',
                boxShadow: activeTab === tab ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
              }}
            >
              {tab === 'ar' ? t.arTab : t.enTab}
            </button>
          ))}
        </div>

        {/* Title */}
        <Input
          label={t.articleTitle}
          value={localeData.title}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder={t.titlePlaceholder}
          required
        />

        {/* Excerpt */}
        <Textarea
          label={t.articleExcerpt}
          value={localeData.excerpt}
          onChange={(e) => updateField('excerpt', e.target.value)}
          placeholder={t.excerptPlaceholder}
          rows={3}
        />

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text)' }}>
            {t.articleCategory}
          </label>
          <select
            value={localeData.category}
            onChange={(e) => updateField('category', e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border text-sm transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--color-input-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            {ARTICLE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Content sections */}
        <div>
          <label className="block text-sm font-medium mb-3" style={{ color: 'var(--color-text)' }}>
            {dict.dashboard.articleContent || 'Content'}
          </label>
          <div className="space-y-4">
            {localeData.content.map((section, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border space-y-3"
                style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg-secondary)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                    {t.sectionHeading} {i + 1}
                  </span>
                  {localeData.content.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSection(i)}
                      className="flex items-center gap-1 text-xs font-medium cursor-pointer transition-colors"
                      style={{ color: 'var(--color-error)' }}
                    >
                      <IconTrash className="w-3.5 h-3.5" />
                      {t.removeSection}
                    </button>
                  )}
                </div>
                <Input
                  value={section.heading}
                  onChange={(e) => updateContentSection(i, 'heading', e.target.value)}
                  placeholder={t.headingPlaceholder}
                />
                <Textarea
                  value={section.text}
                  onChange={(e) => updateContentSection(i, 'text', e.target.value)}
                  placeholder={t.textPlaceholder}
                  rows={4}
                />
              </div>
            ))}
            <button
              type="button"
              onClick={addSection}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}
            >
              <IconPlus className="w-4 h-4" />
              {t.addSection}
            </button>
          </div>
        </div>

        {/* Shared fields separator */}
        <div className="h-px" style={{ background: 'var(--color-border)' }} />

        {/* Image URL */}
        <Input
          label={t.articleImage}
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder={t.imagePlaceholder}
        />

        {/* Status toggle */}
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text)' }}>
            {t.articleStatus}
          </label>
          <div className="flex gap-1 p-1 rounded-xl w-fit" style={{ backgroundColor: 'var(--color-bg-tertiary)' }}>
            {['published', 'draft'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
                style={{
                  backgroundColor: status === s ? 'var(--color-bg-elevated)' : 'transparent',
                  color: status === s ? 'var(--color-text)' : 'var(--color-text-muted)',
                  boxShadow: status === s ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                }}
              >
                {s === 'published' ? dict.dashboard.published : dict.dashboard.draft}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" size="md">
            {mode === 'edit' ? t.saveArticle : t.createArticle}
          </Button>
          <button
            type="button"
            onClick={() => router.push(`/${locale}/dashboard/articles`)}
            className="px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {t.cancel}
          </button>
        </div>
      </form>
    </div>
  );
}
