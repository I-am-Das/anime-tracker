// hooks/useWatchlist.ts
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWatchlist = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('watchlist')
      .select('*')
      .order('updated_at', { ascending: false });

    if (!error && data) setWatchlist(data);
    setLoading(false);
  };

  const updateAnimeProgress = async (animeId: number, fields: Record<string, any>) => {
    const { data, error } = await supabase
      .from('watchlist')
      .update({ ...fields, updated_at: new Date().toISOString() })
      .eq('anime_id', animeId);

    if (!error) {
      setWatchlist((prev) =>
        prev.map((item) => (item.anime_id === animeId ? { ...item, ...fields } : item))
      );
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  // Hybrid Recommendation Parsing Logic
  const getSmartRecommendations = async () => {
    if (watchlist.length === 0) return [];

    // 1. Get user's highest rated anime entries
    const highRated = watchlist
      .filter((item) => item.user_rating && item.user_rating >= 8)
      .sort((a, b) => b.user_rating - a.user_rating);

    if (highRated.length === 0) return [];

    // Fetch Jikan recommendations for the user's top favorite anime
    const targetId = highRated[0].anime_id;
    const res = await fetch(`https://api.jikan.moe/v4/anime/${targetId}/recommendations`);
    const json = await res.json();
    
    const rawRecommendations = json.data || [];

    // 2. Filter out anime already present on the user's watchlist
    const trackedIds = new Set(watchlist.map((item) => item.anime_id));
    const cleanRecommendations = rawRecommendations.filter(
      (rec: any) => !trackedIds.has(rec.entry.mal_id)
    );

    return cleanRecommendations.map((rec: any) => ({
      anime_id: rec.entry.mal_id,
      title: rec.entry.title,
      image_url: rec.entry.images?.jpg?.large_image_url,
    }));
  };

  return { watchlist, loading, updateAnimeProgress, getSmartRecommendations, refresh: fetchWatchlist };
}