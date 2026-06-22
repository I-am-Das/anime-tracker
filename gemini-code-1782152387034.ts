// lib/jikan.ts
const BASE_URL = 'https://api.jikan.moe/v4';

async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url: string, retries = 3, delayMs = 1000): Promise<any> {
  for (let i = 0; i < retries; i++) {
    const res = await fetch(url, { next: { revalidate: 3600 } }); // Cache results for 1 hour
    if (res.status === 429) {
      await delay(delayMs * (i + 1)); // Exponential backoff
      continue;
    }
    if (!res.ok) throw new Error(`Jikan API error: ${res.statusText}`);
    return res.json();
  }
  throw new Error('Rate limit exceeded after multiple retries');
}

export async function searchAnime(query: string) {
  const data = await fetchWithRetry(`${BASE_URL}/anime?q=${encodeURIComponent(query)}&limit=20`);
  return data.data;
}

export async function getTrendingAnime() {
  const data = await fetchWithRetry(`${BASE_URL}/top/anime?filter=airing&limit=10`);
  return data.data;
}

export async function getAnimeDetails(id: number) {
  const data = await fetchWithRetry(`${BASE_URL}/anime/${id}/full`);
  return data.data;
}

export async function getAnimeRecommendations(id: number) {
  const data = await fetchWithRetry(`${BASE_URL}/anime/${id}/recommendations`);
  return data.data;
}