import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'プライバシーポリシー | 株AI分析',
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="text-base font-bold text-[#F59E0B] mb-3 pb-2 border-b border-[#334155]">
        {title}
      </h2>
      <div className="text-sm text-[#94A3B8] leading-relaxed space-y-2">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0F172A]">
      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* ヘッダー */}
        <div className="mb-8">
          <Link href="/" className="text-xs text-[#475569] hover:text-[#F59E0B] transition-colors">
            ← トップに戻る
          </Link>
          <h1 className="text-xl font-bold text-white mt-4">プライバシーポリシー</h1>
          <p className="text-xs text-[#475569] mt-1">最終更新日：2026年5月22日</p>
        </div>

        <div className="bg-[#1E293B] rounded-xl border border-[#334155] p-6">

          <Section title="はじめに">
            <p>
              株AI分析（以下「当サイト」）は、ユーザーのプライバシーを尊重し、
              個人情報の保護に努めます。本ポリシーは、当サイトにおける情報の
              収集・利用方法について説明します。
            </p>
          </Section>

          <Section title="収集する情報">
            <p>当サイトでは、以下の情報を収集することがあります。</p>
            <ul className="list-disc list-inside space-y-1 mt-2 pl-2">
              <li>アクセスログ（IPアドレス、ブラウザの種類、アクセス日時）</li>
              <li>Cookie および localStorage による利用状況データ</li>
              <li>Google Analytics によるアクセス解析データ</li>
            </ul>
          </Section>

          <Section title="Cookieについて">
            <p>
              当サイトでは、分析回数の管理のために localStorage を使用しています。
              これはお客様のブラウザ内にのみ保存され、外部に送信されることはありません。
            </p>
            <p>
              また、広告配信および利用状況の把握のため、Cookie を使用する場合があります。
              Cookie の使用を希望しない場合は、ブラウザの設定から無効にすることができます。
            </p>
          </Section>

          <Section title="広告について">
            <p>
              当サイトでは、Google AdSense を使用して広告を表示しています。
              Google AdSense は、ユーザーの興味に合わせた広告を表示するために
              Cookie を使用することがあります。
            </p>
            <p>
              Google による広告 Cookie の使用については、
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F59E0B] hover:underline mx-1"
              >
                Google のポリシーと規約
              </a>
              をご確認ください。
            </p>
          </Section>

          <Section title="情報の利用目的">
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>サービスの品質向上および改善のため</li>
              <li>不正アクセスの検知および防止のため</li>
              <li>利用状況の分析のため</li>
            </ul>
          </Section>

          <Section title="第三者への情報提供">
            <p>
              当サイトは、法令に基づく場合を除き、収集した情報を第三者に
              提供・開示することはありません。
            </p>
          </Section>

          <Section title="免責事項">
            <p>
              当サイトに掲載されている情報は、投資判断の参考情報として提供するものであり、
              特定の銘柄への投資を推奨するものではありません。
            </p>
            <p>
              AI による分析結果はあくまで参考情報であり、その正確性・完全性を保証するものでは
              ありません。投資判断はご自身の責任において行ってください。
            </p>
            <p>
              当サイトの情報を利用して生じた損害について、当サイトは一切の責任を負いません。
            </p>
          </Section>

          <Section title="お問い合わせ">
            <p>
              プライバシーポリシーに関するお問い合わせは、以下のメールアドレスまでご連絡ください。
            </p>
            <p className="mt-2">
              <a href="mailto:zy089398@gmail.com" className="text-[#F59E0B] hover:underline">
                zy089398@gmail.com
              </a>
            </p>
          </Section>

        </div>

        {/* 戻るリンク */}
        <div className="mt-6 text-center">
          <Link href="/" className="text-sm text-[#475569] hover:text-[#F59E0B] transition-colors">
            ← トップに戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
