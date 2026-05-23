'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { formatDate } from '@/lib/rss';
import BannerAd from '@/components/BannerAd';
import type { AnalysisResult } from '@/lib/types';

// ── Impact バッジ設定 ─────────────────────────────────────────────────────
const IMPACT_CONFIG: Record<AnalysisResult['impact'], {
  bg: string; border: string; text: string; icon: string; label: string;
}> = {
  positive: {
    bg: 'bg-emerald-900/40', border: 'border-emerald-700',
    text: 'text-emerald-400', icon: '📈', label: 'ポジティブ',
  },
  negative: {
    bg: 'bg-red-900/40', border: 'border-red-700',
    text: 'text-red-400', icon: '📉', label: 'ネガティブ',
  },
  neutral: {
    bg: 'bg-slate-800', border: 'border-slate-600',
    text: 'text-slate-300', icon: '➡️', label: '中立',
  },
};

// ── セクションカード ──────────────────────────────────────────────────────
function Section({ icon, title, accentColor, children }: {
  icon: string; title: string; accentColor: string; children: React.ReactNode;
}) {
  return (
    <section className="bg-[#1E293B] rounded-xl border border-[#334155] p-4">
      <h2 className={`flex items-center gap-2 text-sm font-bold mb-3 ${accentColor}`}>
        <span>{icon}</span>{title}
      </h2>
      <div className="border-t border-[#334155] pt-3">
        {children}
      </div>
    </section>
  );
}

// ── メインコンテンツ ──────────────────────────────────────────────────────
export default function ResultContent() {
  const params = useSearchParams();

  const title       = params.get('title')       ?? '';
  const source      = params.get('source')      ?? '';
  const publishedAt = params.get('publishedAt') ?? '';
  const url         = params.get('url')         ?? '';
  const summary     = params.get('summary')     ?? '';
  const impact      = (params.get('impact') ?? 'neutral') as AnalysisResult['impact'];
  const points: string[] = JSON.parse(params.get('points') ?? '[]');
  const advice      = params.get('advice')      ?? '';

  const cfg = IMPACT_CONFIG[impact] ?? IMPACT_CONFIG.neutral;

  return (
    <div className="min-h-screen bg-[#0F172A] pb-28">
      <div className="max-w-2xl mx-auto px-4 pt-5 flex flex-col gap-4">

        {/* トップバナー広告 */}
        <BannerAd position="top" />

        {/* ニュースタイトルカード */}
        <div className="bg-[#1E293B] rounded-xl border border-[#334155] p-4">
          <div className="flex items-center gap-2 text-xs text-[#475569] mb-1.5">
            <span className="font-medium text-[#94A3B8]">{source}</span>
            {publishedAt && <><span>·</span><span>{formatDate(publishedAt)}</span></>}
          </div>
          <p className="text-sm font-bold text-white leading-snug">{title}</p>
          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer"
              className="inline-block text-xs text-[#F59E0B] hover:underline mt-2 font-medium">
              元記事を読む →
            </a>
          )}
        </div>

        {/* 株価への影響バッジ */}
        <div className={`rounded-xl border p-4 ${cfg.bg} ${cfg.border}`}>
          <p className="text-xs text-[#475569] mb-1.5 font-medium tracking-wide">
            株価への影響予測
          </p>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{cfg.icon}</span>
            <span className={`text-2xl font-bold ${cfg.text}`}>{cfg.label}</span>
          </div>
        </div>

        {/* 要約 */}
        <Section icon="📝" title="要約" accentColor="text-white">
          <p className="text-sm text-[#94A3B8] leading-relaxed whitespace-pre-wrap">
            {summary}
          </p>
        </Section>

        {/* 注目ポイント */}
        <Section icon="💡" title="注目ポイント" accentColor="text-[#F59E0B]">
          <ul className="flex flex-col gap-2.5">
            {points.map((point, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-[#94A3B8]">
                <span className="text-[#F59E0B] font-bold shrink-0 mt-0.5">◆</span>
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* 投資家へのアドバイス */}
        <Section icon="🎯" title="投資家へのアドバイス" accentColor="text-emerald-400">
          <p className="text-sm text-[#94A3B8] leading-relaxed whitespace-pre-wrap">
            {advice}
          </p>
        </Section>

        {/* 戻るボタン */}
        <Link href="/"
          className="block text-center bg-[#1E293B] border border-[#334155] text-[#F59E0B] text-sm font-bold py-3.5 rounded-xl hover:bg-[#334155] transition-colors">
          ← ニュース一覧に戻る
        </Link>

      </div>

      {/* ボトムバナー広告（固定） */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0F172A] border-t border-[#1E293B] px-4 py-2 z-50">
        <div className="max-w-2xl mx-auto">
          <BannerAd position="bottom" />
        </div>
      </div>
    </div>
  );
}
