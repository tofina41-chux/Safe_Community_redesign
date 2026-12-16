
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  LoaderCircle,
  Megaphone,
  Newspaper,
} from 'lucide-react';

import Button from '../../components/ui/Button.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import CTASection from '../../components/common/CTASection.jsx';

import { getPublishedNewsArticles } from '../../services/newsService.js';
import { getPublicMediaById } from '../../services/mediaService.js';

const newsCategories = [
  {
    id: 'latest-news',
    number: '01',
    title: 'Latest News',
    description:
      'Updates, announcements and developments from Safe Community Kenya.',
    icon: Newspaper,
    theme: 'blue',
    status: 'Published articles',
  },
  {
    id: 'stories',
    number: '02',
    title: 'Stories from the Field',
    description:
      'Stories and experiences that help bring the organisation’s work to life.',
    icon: BookOpen,
    theme: 'green',
    status: 'Stories coming soon',
  },
  {
    id: 'announcements',
    number: '03',
    title: 'Announcements & Events',
    description:
      'Important notices, event announcements and opportunities to participate.',
    icon: Megaphone,
    theme: 'orange',
    status: 'Announcements coming soon',
  },
];

const categoryThemes = {
  blue: {
    icon: 'bg-sky-100 text-sky-700',
    number: 'text-brand-primary-700',
    line: 'bg-brand-primary-500',
    hover: 'hover:border-sky-300',
  },
  green: {
    icon: 'bg-green-100 text-green-700',
    number: 'text-brand-secondary-700',
    line: 'bg-brand-secondary-500',
    hover: 'hover:border-green-300',
  },
  orange: {
    icon: 'bg-orange-100 text-orange-700',
    number: 'text-brand-orange-600',
    line: 'bg-brand-orange-500',
    hover: 'hover:border-orange-300',
  },
};

function formatDate(date) {
  if (!date) return 'Date unavailable';

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Date unavailable';
  }

  return parsedDate.toLocaleDateString('en-KE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function getArticleUrl(article) {
  return article?.slug
    ? `/news/${encodeURIComponent(article.slug)}`
    : null;
}

function NewsCategoryCard({ item }) {
  const Icon = item.icon;
  const style = categoryThemes[item.theme] || categoryThemes.blue;

  return (
    <article
      id={item.id}
      className={`group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${style.hover}`}
    >
      <div className="flex items-start justify-between">
        <span
          className={`font-heading text-sm font-extrabold tracking-widest ${style.number}`}
        >
          {item.number}
        </span>

        <div
          aria-hidden="true"
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${style.icon}`}
        >
          <Icon size={23} strokeWidth={1.8} />
        </div>
      </div>

      <div className={`mt-6 h-1 w-10 rounded-full ${style.line}`} />

      <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-slate-950">
        {item.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
        {item.description}
      </p>

      <div className="mt-7 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400">
          <span className="h-2 w-2 shrink-0 rounded-full bg-slate-300" />
          {item.status}
        </span>

        <ArrowUpRight
          size={17}
          className="shrink-0 text-slate-300 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-slate-600"
          aria-hidden="true"
        />
      </div>
    </article>
  );
}

function ArticleImage({ article, media, featured = false }) {
  const [failedUrl, setFailedUrl] = useState('');

  const imageUrl = media?.public_url;
  const showImage = imageUrl && failedUrl !== imageUrl;

  if (showImage) {
    return (
      <img
        src={imageUrl}
        alt={media?.alt_text || article.title}
        className="h-full w-full object-cover"
        loading="lazy"
        onError={() => setFailedUrl(imageUrl)}
      />
    );
  }

  return (
    <div className="relative flex h-full min-h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-sky-100 via-sky-50 to-green-100">
      <div
        aria-hidden="true"
        className="absolute -left-10 -top-10 h-40 w-40 rounded-full border-[20px] border-white/40"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-16 -right-8 h-48 w-48 rounded-full border-[24px] border-white/40"
      />

      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/90 text-sky-700 shadow-sm">
        <Newspaper size={featured ? 32 : 27} strokeWidth={1.5} />
      </div>
    </div>
  );
}

function ArticleCard({ article, media }) {
  const articleUrl = getArticleUrl(article);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="h-52 shrink-0 overflow-hidden bg-slate-100">
        <ArticleImage article={article} media={media} />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="inline-flex items-center gap-2 text-xs font-semibold text-brand-primary-700">
          <CalendarDays size={14} />
          {formatDate(article.published_at)}
        </p>

        <h3 className="mt-4 line-clamp-2 font-heading text-xl font-bold leading-snug text-slate-950">
          {article.title}
        </h3>

        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-slate-600">
          {article.excerpt || 'Discover this update from Safe Community Kenya.'}
        </p>

        {articleUrl ? (
          <Link
            to={articleUrl}
            className="mt-6 inline-flex w-fit items-center gap-2 border-b-2 border-brand-primary-500 pb-1 text-sm font-bold text-brand-primary-700 transition hover:gap-3 hover:text-brand-secondary-700"
            aria-label={`Read more: ${article.title}`}
          >
            Read full story
            <ArrowUpRight size={17} />
          </Link>
        ) : (
          <p className="mt-6 text-xs text-slate-400">
            Article link unavailable
          </p>
        )}
      </div>
    </article>
  );
}

export default function News() {
  const [articles, setArticles] = useState([]);
  const [mediaById, setMediaById] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadNews() {
      try {
        setLoading(true);
        setError('');

        const publishedArticles = await getPublishedNewsArticles();

        if (!isMounted) return;

        setArticles(publishedArticles);

        const mediaIds = [
          ...new Set(
            publishedArticles
              .map((article) => article.featured_image_id)
              .filter(Boolean)
          ),
        ];

        const mediaResults = await Promise.all(
          mediaIds.map(async (mediaId) => {
            try {
              const media = await getPublicMediaById(mediaId);
              return [mediaId, media];
            } catch {
              return [mediaId, null];
            }
          })
        );

        if (!isMounted) return;

        setMediaById(Object.fromEntries(mediaResults));
      } catch (err) {
        if (isMounted) {
          setError(
            err.message || 'Unable to load news articles at the moment.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadNews();

    return () => {
      isMounted = false;
    };
  }, []);

  const latestArticle = articles[0];
  const remainingArticles = articles.slice(1);
  const latestArticleUrl = getArticleUrl(latestArticle);

  return (
    <div className="public-news overflow-hidden">
      {/* News Hero */}
      <section
        className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-slate-950 bg-cover bg-center sm:min-h-[600px]"
        style={{
          backgroundImage: "url('/images/news.jpg')",
        }}
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/20" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-20 sm:px-8 sm:pb-28 sm:pt-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
              <Newspaper size={15} />
              News, updates & stories
            </span>

            <h1 className="mt-7 font-heading text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              News & Stories
              <span className="mt-2 block text-brand-orange-400">
                Voices that matter.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              The latest updates, stories and voices from our community.
              Discover the people, activities and developments connected
              to Safe Community Kenya.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href="#latest-news"
                size="lg"
                showArrow
                className="!border-white !bg-white !text-slate-950 hover:!bg-sky-50"
              >
                Browse Updates
              </Button>

              <Button
                to="/get-involved"
                variant="outline"
                size="lg"
                className="!border-white/70 !text-white hover:!border-white hover:!bg-white hover:!text-slate-950"
              >
                Get involved
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-2">
              <span className="h-1.5 w-12 rounded-full bg-sky-400" />
              <span className="h-1.5 w-7 rounded-full bg-green-400" />
              <span className="h-1.5 w-4 rounded-full bg-orange-400" />
              <span className="h-1.5 w-3 rounded-full bg-red-400" />
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute -bottom-10 left-[-10%] h-20 w-[120%] rounded-[50%] bg-white"
        />
      </section>

      {/* Latest published article */}
      <section
        id="latest-news"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mb-9">
          <SectionHeading
            eyebrow="Latest update"
            title="From our community."
            description="The latest news and updates published by Safe Community Kenya."
            theme="green"
          />
        </div>

        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center">
            <LoaderCircle
              size={32}
              className="animate-spin text-brand-primary-600"
            />
            <p className="mt-4 text-sm font-medium text-slate-500">
              Loading published articles...
            </p>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center"
          >
            <p className="font-semibold text-red-800">
              We couldn't load the latest updates.
            </p>
            <p className="mt-2 text-sm text-red-700">{error}</p>
          </div>
        ) : !latestArticle ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
              <Newspaper size={30} />
            </div>

            <h3 className="mt-5 font-heading text-xl font-bold text-slate-950">
              No published articles yet
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">
              New articles and community updates will appear here once they
              have been reviewed and published.
            </p>
          </div>
        ) : (
          <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[1.1fr_0.9fr]">
            <div className="min-h-64 overflow-hidden bg-slate-100 sm:min-h-80">
              <ArticleImage
                article={latestArticle}
                media={mediaById[latestArticle.featured_image_id]}
                featured
              />
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-sky-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
                <Newspaper size={13} />
                Latest article
              </span>

              <h3 className="mt-5 font-heading text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-3xl">
                {latestArticle.title}
              </h3>

              <p className="mt-4 line-clamp-4 text-sm leading-7 text-slate-600">
                {latestArticle.excerpt ||
                  'Read the latest update from Safe Community Kenya.'}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                <CalendarDays size={14} />
                {formatDate(latestArticle.published_at)}
              </div>

              {latestArticleUrl ? (
                <Link
                  to={latestArticleUrl}
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-lg bg-brand-primary-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-primary-700"
                >
                  Read the full article
                  <ArrowUpRight size={17} />
                </Link>
              ) : (
                <p className="mt-6 text-xs text-slate-400">
                  Article link unavailable
                </p>
              )}
            </div>
          </article>
        )}
      </section>

      {/* More published articles */}
      {!loading && !error && remainingArticles.length > 0 && (
        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10">
              <SectionHeading
                eyebrow="Keep reading"
                title="More from our community."
                description="Explore more updates and stories from Safe Community Kenya."
                theme="blue"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {remainingArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  media={mediaById[article.featured_image_id]}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* News categories */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10">
            <SectionHeading
              eyebrow="Explore our updates"
              title="News, stories & announcements."
              description="Different ways to stay connected with the organisation, its activities and its work."
              theme="blue"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {newsCategories.map((item) => (
              <NewsCategoryCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <CTASection
          eyebrow="Stay connected"
          title="Be part of the conversation."
          description="Connect with Safe Community Kenya and discover ways to participate in its work."
          primaryLabel="Contact us"
          primaryTo="/contact"
          secondaryLabel="Get involved"
          secondaryTo="/get-involved"
          theme="dark"
        />
      </section>
    </div>
  );
}
