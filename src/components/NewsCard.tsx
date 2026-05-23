'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { NewsItem } from '@/lib/types';
import { formatDate } from '@/lib/rss';
import { canAnalyze, getRemainingCount } from '@/lib/limit';

type Props = {
  news: NewsItem;
};

const SOURCE_BADGE: Record<string, string> = {
  'ITmedia':       'bg-blue-900/40   text-blue-400   border-blue-800',
  '東洋経済':       'bg-red-900/40    text-red-400    border-red-800',
  'Yahoo!ニュース': 'bg-purple-900/40 text-purple-400 border-purple-800',
};

export default function NewsCard({ news }: Props) {
  const [remaining, setRemaining] = useState<number>(3);
  const [allowed,   setAllowed]   = useState<boolean>(true);

  useEffect(() => {
    setRemaining(getRemainingCount());
    setAllowed(canAnalyze());
  }, []);

  const params = new URLSearchParams({
    title:       news.title,
    summary:     news.summary,
    source:      news.source,
    publishedAt: news.publishedAt,
    url:         news.url,
  });

  return (
    <article className="bg-[#1E293B] rounded-xl border border-[#334155] p-4 transition-all duration-200 hover:border-[#F59E0B]/50 hover:shadow-lg hover:shadow-black/30 group">

      {/* ソース・日時 */}
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${SOURCE_BADGE[news.source] ?? 'bg-slate-800 text-slate-400 border-slate-700'}`}>
          {news.source}
        </span>
        <span className="text-xs text-[#475569]">{formatDate(news.publishedAt)}</span>
      </div>

      {/* タイトル */}
      <h2 className="text-sm font-bold text-white leading-snug mb-3 line-clamp-2 group-hover:text-[#F59E0B] transition-colors">
        {news.title}
      </h2>

      {/* サマリー */}
      {news.summary && (
        <p className="text-xs text-[#94A3B8] leading-relaxed line-clamp-2 mb-4">
          {news.summary}
        </p>
      )}

      {/* フッター：残り回数 + ボタン */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-[#475569]">
          {allowed
            ? `今日の残り分析回数: ${remaining}回`
            : '本日の無料分析は終了しました（残り0回）'}
        </span>

        {allowed ? (
          <Link
            href={`/analyze?${params.toString()}`}
            className="shrink-0 inline-flex items-center gap-1.5 bg-[#F59E0B] text-[#0F172A] text-xs font-bold px-4 py-2 rounded-full hover:bg-[#FBBF24] active:scale-95 transition-all duration-150"
          >
            <span>✦</span>AIで分析する
          </Link>
        ) : (
          <span className="shrink-0 inline-flex items-center gap-1.5 bg-[#334155] text-[#475569] text-xs font-bold px-4 py-2 rounded-full cursor-not-allowed">
            <span>✦</span>AIで分析する
          </span>
        )}
      </div>
    </article>
  );
}
