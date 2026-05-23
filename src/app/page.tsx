import { fetchStockNews } from '@/lib/rss';
import NewsCard from '@/components/NewsCard';
import BannerAd from '@/components/BannerAd';

export const revalidate = 300; // 5分キャッシュ

export default async function HomePage() {
  const news = await fetchStockNews();

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <div className="max-w-2xl mx-auto px-4 pb-24">

        {/* ロゴ */}
        <header className="py-6 text-center">
          <h1 className="text-2xl font-bold tracking-widest">
            <span className="text-[#F59E0B]">株</span>
            <span className="text-white">AI</span>
            <span className="text-[#94A3B8] text-lg font-normal ml-1">分析</span>
          </h1>
          <p className="text-xs text-[#475569] mt-1 tracking-wide">
            最新の株式ニュースをAIが即座に分析
          </p>
        </header>

        {/* トップバナー広告 */}
        <div className="mb-5">
          <BannerAd position="top" />
        </div>

        {/* ニュース一覧 */}
        {news.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-4xl mb-3">📰</p>
            <p className="text-sm text-[#94A3B8]">ニュースを取得できませんでした</p>
            <p className="text-xs text-[#475569] mt-1">しばらくしてから再度お試しください</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-[#475569] tracking-wide">最新ニュース</p>
              <span className="text-xs text-[#475569] tabular-nums">{news.length}件</span>
            </div>
            <ul className="flex flex-col gap-3">
              {news.map((item) => (
                <li key={item.id}>
                  <NewsCard news={item} />
                </li>
              ))}
            </ul>
          </>
        )}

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
