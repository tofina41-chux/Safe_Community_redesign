
import { supabase } from './supabase.js';

export async function getDashboardData() {
  const [
    articlesResult,
    mediaResult,
    programmesResult,
    activityResult,
  ] = await Promise.all([
    supabase
      .from('news_posts')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'published'),

    supabase
      .from('media_assets')
      .select('id', { count: 'exact', head: true }),

    supabase
      .from('programmes')
      .select('id', { count: 'exact', head: true }),

    supabase
      .from('activity_logs')
      .select('id, user_id, action, entity_type, created_at')
      .order('created_at', { ascending: false })
      .limit(5),
  ]);

  const errors = [
    articlesResult.error,
    mediaResult.error,
    programmesResult.error,
    activityResult.error,
  ].filter(Boolean);

  if (errors.length > 0) {
    throw new Error(errors.map((error) => error.message).join('; '));
  }

  const userIds = [
    ...new Set(
      activityResult.data
        .map((item) => item.user_id)
        .filter(Boolean)
    ),
  ];

  let profiles = [];

  if (userIds.length > 0) {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, full_name')
      .in('id', userIds);

    if (error) throw error;

    profiles = data ?? [];
  }

  const profileMap = new Map(
    profiles.map((profile) => [profile.id, profile.full_name])
  );

  const activities = activityResult.data.map((item) => ({
    ...item,
    userName: item.user_id
      ? profileMap.get(item.user_id) || 'Staff member'
      : 'System',
  }));

  return {
    stats: {
      articles: articlesResult.count ?? 0,
      media: mediaResult.count ?? 0,
      programmes: programmesResult.count ?? 0,
    },
    activities,
  };
}
