import Parser from 'rss-parser';
import { NewsItem } from './types';

export async function fetchStockNews(): Promise<NewsItem[]> {
  const parser = new Parser({
    timeout: 10000,
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; RSS reader)' },
  });

  const feeds = [
    { url: 'https://rss.itmedia.co.jp/rss/2.0/business.xml', source: 'ITmedia' },
    { url: 'https://toyokeizai.net/list/feed/rss',           source: '東洋経済' },
    { url: 'https://news.yahoo.co.jp/rss/topics/business.xml', source: 'Yahoo!ニュース' },
  ];

  const allNews: NewsItem[] = [];

  for (const feed of feeds) {
    try {
      const result = await parser.parseURL(feed.url);
      const items = result.items.slice(0, 10).map((item, index) => ({
        id: `${feed.source}-${index}-${Date.now()}`,
        title: item.title || '',
        summary: item.contentSnippet || item.content || '',
        url: item.link || '',
        source: feed.source,
        publishedAt: item.pubDate || item.isoDate || '',
      }));
      allNews.push(...items);
    } catch (e) {
      console.error(`RSS取得エラー: ${feed.source}`, e);
    }
  }

  return allNews
    .sort((a, b) => {
      const da = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const db = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return db - da;
    })
    .slice(0, 20);
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return '';
  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}分前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}時間前`;
  return `${Math.floor(hours / 24)}日前`;
}

export const fetchAllNews = fetchStockNews;
