'use client';

import { useState, useEffect, useCallback } from 'react';
import { seedArticles } from '@/content/articles/articles';

const STORAGE_KEY = 'fw-articles';

function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function useArticles() {
  const [articles, setArticles] = useState(seedArticles);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const userArticles = stored ? JSON.parse(stored) : [];
      const seedIds = new Set(seedArticles.map((a) => a.id));
      const merged = [
        ...seedArticles,
        ...userArticles.filter((a) => !seedIds.has(a.id)),
      ];
      setArticles(merged);
    } catch {
      /* ignore corrupted data */
    }
    setLoaded(true);
  }, []);

  const persist = useCallback(
    (updated) => {
      const userOnly = updated.filter((a) => !a.id.startsWith('seed-'));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userOnly));
      setArticles(updated);
    },
    []
  );

  const createArticle = useCallback(
    (data) => {
      const now = new Date().toISOString();
      const article = {
        ...data,
        id: crypto.randomUUID(),
        slug: generateSlug(data.en?.title || data.ar?.title || 'article'),
        createdAt: now,
        updatedAt: now,
      };
      const updated = [article, ...articles];
      persist(updated);
      return article;
    },
    [articles, persist]
  );

  const updateArticle = useCallback(
    (id, data) => {
      const updated = articles.map((a) =>
        a.id === id
          ? { ...a, ...data, updatedAt: new Date().toISOString() }
          : a
      );
      persist(updated);
    },
    [articles, persist]
  );

  const deleteArticle = useCallback(
    (id) => {
      persist(articles.filter((a) => a.id !== id));
    },
    [articles, persist]
  );

  const getArticle = useCallback(
    (id) => articles.find((a) => a.id === id),
    [articles]
  );

  const getArticleBySlug = useCallback(
    (slug) => articles.find((a) => a.slug === slug),
    [articles]
  );

  return {
    articles,
    loaded,
    getArticle,
    getArticleBySlug,
    createArticle,
    updateArticle,
    deleteArticle,
  };
}
