'use client';

type Props = {
  position?: 'top' | 'bottom';
};

/**
 * バナー広告コンポーネント
 * 現在はダミー表示。AdSense導入時は中身を <ins class="adsbygoogle" ...> に差し替える。
 *
 * 差し替え例:
 *   <ins className="adsbygoogle"
 *     style={{ display: 'block' }}
 *     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
 *     data-ad-slot="XXXXXXXXXX"
 *     data-ad-format="auto"
 *     data-full-width-responsive="true" />
 */
export default function BannerAd({ position = 'bottom' }: Props) {
  return (
    <div
      className={`
        w-full flex items-center justify-center
        border border-dashed border-[#334155]
        bg-[#1E293B] text-[#475569] text-xs tracking-widest
        ${position === 'top' ? 'h-14 rounded-xl' : 'h-14 rounded-xl'}
      `}
    >
      広 告
    </div>
  );
}
