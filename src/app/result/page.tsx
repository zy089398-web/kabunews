import { Suspense } from 'react';
import ResultContent from './ResultContent';

export default function ResultPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center text-[#94A3B8] text-sm">
        読み込み中...
      </div>
    }>
      <ResultContent />
    </Suspense>
  );
}
