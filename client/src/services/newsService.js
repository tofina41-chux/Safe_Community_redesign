
import { supabase } from './supabase.js';

const ARTICLE_FIELDS = `
  id,
  title,
  slug,
  excerpt,
  body,
  featured_image_id,
  author_id,
  status,
  published_at,
  created_at,
  updated_at
`;

function handleError(error, fallback) {
  if (error) {
    throw new Error(error.message || fallback);
  }
}

export async function getNewsArticles() {
  const { data, error } = await supabase
    .from('news_posts')
    .select(ARTICLE_FIELDS)
    .order('created_at', { ascending: false });

  handleError(error, 'Unable to load articles.');
  return data ?? [];
}

export async function getNewsArticle(id) {
  const { data, error } = await supabase
    .from('news_posts')
    .select(ARTICLE_FIELDS)
    .eq('id', id)
    .single();

  handleError(error, 'Unable to load this article.');
  return data;
}

/**
 * Public website: retrieve published articles only.
 */
export async function getPublishedNewsArticles() {
  const { data, error } = await supabase
    .from('news_posts')
    .select(ARTICLE_FIELDS)
    .eq('status', 'published')
    .not('published_at', 'is', null)
    .order('published_at', { ascending: false });

  handleError(error, 'Unable to load published articles.');
  return data ?? [];
}

/**
 * Public website: retrieve one published article using its URL slug.
 * Drafts, articles under review and archived content remain inaccessible.
 */
export async function getPublishedNewsArticleBySlug(slug) {
  const { data, error } = await supabase
    .from('news_posts')
    .select(ARTICLE_FIELDS)
    .eq('slug', slug)
    .eq('status', 'published')
    .not('published_at', 'is', null)
    .maybeSingle();

  handleError(error, 'Unable to load this article.');

  if (!data) {
    throw new Error('This article could not be found or is no longer available.');
  }

  return data;
}

// Always create as draft first because of the contributor INSERT policy.
export async function createNewsArticle(article) {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  handleError(userError, 'Unable to identify the signed-in user.');

  if (!user) {
    throw new Error('You must be signed in to create an article.');
  }

  const payload = {
    title: article.title?.trim(),
    slug: article.slug?.trim(),
    excerpt: article.excerpt?.trim() || null,
    body: article.body || '',
    featured_image_id: article.featured_image_id || null,
    author_id: user.id,
    status: 'draft',
    published_at: null,
  };

  const { data, error } = await supabase
    .from('news_posts')
    .insert(payload)
    .select(ARTICLE_FIELDS)
    .single();

  handleError(error, 'Unable to create the article.');
  return data;
}

export async function updateNewsArticle(id, article) {
  const payload = {
    title: article.title?.trim(),
    slug: article.slug?.trim(),
    excerpt: article.excerpt?.trim() || null,
    body: article.body || '',
    featured_image_id: article.featured_image_id || null,
    updated_at: new Date().toISOString(),
  };

  if (article.status) {
    payload.status = article.status;
  }

  const { data, error } = await supabase
    .from('news_posts')
    .update(payload)
    .eq('id', id)
    .select(ARTICLE_FIELDS)
    .single();

  handleError(error, 'Unable to save article changes.');
  return data;
}

export async function submitNewsArticleForReview(id) {
  const { data, error } = await supabase
    .from('news_posts')
    .update({
      status: 'in_review',
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select(ARTICLE_FIELDS)
    .single();

  handleError(error, 'Unable to submit the article for review.');
  return data;
}

export async function publishNewsArticle(id) {
  const { data, error } = await supabase
    .from('news_posts')
    .update({
      status: 'published',
      published_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select(ARTICLE_FIELDS)
    .single();

  handleError(error, 'Unable to publish the article.');
  return data;
}

export async function archiveNewsArticle(id) {
  const { data, error } = await supabase
    .from('news_posts')
    .update({
      status: 'archived',
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select(ARTICLE_FIELDS)
    .single();

  handleError(error, 'Unable to archive the article.');
  return data;
}

export async function deleteNewsArticle(id) {
  const { error } = await supabase
    .from('news_posts')
    .delete()
    .eq('id', id);

  handleError(error, 'Unable to delete the article.');
  return true;
}
