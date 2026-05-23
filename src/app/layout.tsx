import type { Metadata } from 'next';
import { Noto_Sans_JP } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-jp',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '株AI分析',
  description: '最新の株式ニュースをAIが即座に分析。投資判断をサポートします。',
  other: {
    'google-adsense-account': 'ca-pub-8981011615816231',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} h-full`}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8981011615816231"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0F172A] font-sans antialiased">

        {/* 免責事項バナー */}
        <div className="w-full bg-[#FEF3C7] text-[#92400E] text-xs text-center px-4 py-2 font-medium">
          ※当サイトの情報は投資判断の参考情報であり、投資を推奨するものではありません
        </div>

        {/* メインコンテンツ */}
        <div className="flex-1">
          {children}
        </div>

        {/* フッター */}
        <footer className="bg-[#0F172A] border-t border-[#1E293B] px-4 py-5 mt-4">
          <div className="max-w-2xl mx-auto flex flex-col items-center gap-2">
            <div className="flex items-center gap-4 text-xs text-[#475569]">
              <Link href="/privacy" className="hover:text-[#F59E0B] transition-colors">
                プライバシーポリシー
              </Link>
              <span>|</span>
              <a href="mailto:zy089398@gmail.com" className="hover:text-[#F59E0B] transition-colors">
                お問い合わせ
              </a>
            </div>
            <p className="text-[10px] text-[#334155] text-center">
              © 2026 株AI分析. 投資判断はご自身の責任で行ってください。
            </p>
          </div>
        </footer>

      </body>
    </html>
  );
}
