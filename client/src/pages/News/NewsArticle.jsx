
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  LoaderCircle,
  Newspaper,
  AlertCircle,
} from 'lucide-react';
import DOMPurify from 'dompurify';

import { getPublishedNewsArticleBySlug } from '../../services/newsService.js';
import { getPublicMediaById } from '../../services/mediaService.js';

function formatDate(date) {
  if (!date) return '';

  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function NewsArticle() {
  const { slug } = useParams();

  const [article, setArticle] = useState(null);
  const [featuredImage, setFeaturedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadArticle() {
      try {
        setLoading(true);
        setError('');

        const data = await getPublishedNewsArticleBySlug(slug);

        if (!active) return;

        setArticle(data);

        if (data.featured_image_id) {
          try {
            const media = await getPublicMediaById(
              data.featured_image_id
            );

            if (active && media?.public_url) {
              setFeaturedImage(media.public_url);
            }
          } catch (imageError) {
            console.error('Unable to load featured image:', imageError);
          }
        }
      } catch (loadError) {
        if (active) {
          setError(
            loadError.message || 'Unable to load this article.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadArticle();

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <LoaderCircle size={32} className="animate-spin" />
          <p>Loading article...</p>
        </div>
      </section>
    );
  }

  if (error || !article) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center">
        <AlertCircle
          size={42}
          className="mx-auto mb-5 text-red-500"
        />

        <h1 className="text-3xl font-bold text-slate-900">
          Article unavailable
        </h1>

        <p className="mt-3 text-slate-600">
          {error || 'This article could not be found.'}
        </p>

        <Link
          to="/news"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-sky-700 px-6 py-3 font-semibold text-white transition hover:bg-sky-800"
        >
          <ArrowLeft size={17} />
          Back to News
        </Link>
      </section>
    );
  }

  const safeBody = DOMPurify.sanitize(article.body || '');

  return (
    <article className="bg-white">
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">

        <Link
          to="/news"
          className="mb-8 inline-flex items-center gap-2 font-semibold text-sky-700 transition hover:text-green-700"
        >
          <ArrowLeft size={18} />
          Back to News & Stories
        </Link>

        <header className="mx-auto mb-10 max-w-4xl">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-green-700">
            <Newspaper size={17} />
            Safe Community Kenya
          </div>

          <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-500">
            {article.published_at && (
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={17} />
                {formatDate(article.published_at)}
              </span>
            )}
          </div>

          {article.excerpt && (
            <p className="mt-7 border-l-4 border-green-600 pl-5 text-lg leading-relaxed text-slate-600 sm:text-xl">
              {article.excerpt}
            </p>
          )}
        </header>

        {featuredImage && (
          <div className="mb-12 overflow-hidden rounded-2xl bg-slate-100">
            <img
              src={featuredImage}
              alt={article.title}
              className="max-h-[560px] w-full object-cover"
            />
          </div>
        )}

        <div className="mx-auto max-w-3xl">
          <div
            className="news-article-content"
            dangerouslySetInnerHTML={{ __html: safeBody }}
          />
        </div>

        <div className="mx-auto mt-14 max-w-3xl border-t border-slate-200 pt-8">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 rounded-full bg-sky-700 px-6 py-3 font-semibold text-white transition hover:bg-sky-800"
          >
            <ArrowLeft size={17} />
            Explore More Stories
          </Link>
        </div>

      </div>
    </article>
  );
}
