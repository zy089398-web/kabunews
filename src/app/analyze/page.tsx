'use client';

import { useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import type { AnalysisResult } from '@/lib/types';
import { canAnalyze, incrementAnalysisCount } from '@/lib/limit';

// ── モックフォールバック ───────────────────────────────────────────────────
const MOCK_RESULT: AnalysisResult = {
  summary: 'このニュースはサンプルの要約です。実際の分析結果がここに表示されます。',
  impact: 'positive',
  points: [
    '注目ポイント1：業績への影響が期待される',
    '注目ポイント2：市場全体への波及効果あり',
    '注目ポイント3：中長期的に注視が必要',
  ],
  advice: '現時点では様子見が賢明です。追加情報を待ってから判断しましょう。',
};

// ── Next.js API Route 経由で Claude API を呼び出す ─────────────────────────
async function analyze(title: string, summary: string): Promise<AnalysisResult> {
  const res = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ newsTitle: title, newsSummary: summary }),
  });

  if (!res.ok) {
    console.warn('API failed, using mock');
    await new Promise((r) => setTimeout(r, 3000));
    return MOCK_RESULT;
  }

  const data = await res.json();
  return data.analysis;
}
// ──────────────────────────────────────────────────────────────────────────

const STATUS_STEPS = [
  '株価データを解析しています...',
  'ニュースの影響度を評価中...',
  'AIがレポートを生成中...',
];

function AnalyzeContent() {
  const router = useRouter();
  const params = useSearchParams();
  const called = useRef(false);

  const title       = params.get('title')       ?? '';
  const summary     = params.get('summary')     ?? '';
  const source      = params.get('source')      ?? '';
  const publishedAt = params.get('publishedAt') ?? '';
  const url         = params.get('url')         ?? '';

  useEffect(() => {
    if (called.current) return;
    called.current = true;

    // 制限チェック（直接アクセス対策）
    if (!canAnalyze()) {
      router.replace('/');
      return;
    }
    incrementAnalysisCount();

    analyze(title, summary)
      .then((result) => {
        const p = new URLSearchParams({
          title, source, publishedAt, url,
          summary: result.summary,
          impact:  result.impact,
          points:  JSON.stringify(result.points),
          advice:  result.advice,
        });
        router.replace(`/result?${p.toString()}`);
      })
      .catch(() => router.replace('/'));
  }, [title, summary, source, publishedAt, url, router]);

  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center px-4 gap-8">

      {/* スピナー */}
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 rounded-full border-4 border-[#1E293B]" />
        <div className="absolute inset-0 rounded-full border-4 border-[#F59E0B] border-t-transparent animate-spin" />
        <div className="absolute inset-2 rounded-full border-4 border-[#F59E0B]/20 border-b-transparent animate-spin [animation-direction:reverse] [animation-duration:1.5s]" />
      </div>

      {/* テキスト */}
      <div className="text-center">
        <p className="text-xl font-bold text-white tracking-wide mb-1">
          AIが分析中
          <span className="inline-flex gap-0.5 ml-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="text-[#F59E0B] animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}>.</span>
            ))}
          </span>
        </p>
        <p className="text-xs text-[#475569] max-w-xs line-clamp-2">{title}</p>
      </div>

      {/* ステータスステップ */}
      <div className="flex flex-col gap-2 w-full max-w-xs">
        {STATUS_STEPS.map((msg, i) => (
          <div key={i}
            className="flex items-center gap-2.5 text-xs text-[#94A3B8] opacity-0"
            style={{ animation: `fadeSlideIn 0.4s ease ${i * 1.0 + 0.4}s forwards` }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" />
            {msg}
          </div>
        ))}
      </div>

      {/* 動画広告エリア（ダミー） */}
      <div className="w-full max-w-sm mt-2">
        <div className="relative w-full rounded-xl border border-dashed border-[#334155] bg-[#1E293B] overflow-hidden"
          style={{ paddingTop: '56.25%' }}>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#475569]">
            <span className="text-3xl">▶</span>
            <span className="text-xs tracking-widest">動画広告</span>
          </div>
        </div>
        <p className="text-center text-[10px] text-[#334155] mt-1">
          広告視聴中に分析を実行しています
        </p>
      </div>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default function AnalyzePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center text-[#94A3B8] text-sm">
        読み込み中...
      </div>
    }>
      <AnalyzeContent />
    </Suspense>
  );
}
