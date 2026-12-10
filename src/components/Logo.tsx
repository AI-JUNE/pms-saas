import Link from 'next/link';

/**
 * GOWON 워드마크 — 모회사 사이트(gowon.co.kr)와 같은 색동 마크 + 「GOWON」(Montserrat 굵게) + 제품명.
 * 다른 GOWON 서비스(GOWON Callbot 등)와 같은 꼴이다. 마크 파일은 public/brand/gowon-mark.png.
 */
export function Logo({ href = '/dashboard', label = '홈으로' }: { href?: string; label?: string }) {
  return (
    <Link href={href} className="brand" aria-label={label}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="brand-mark" src="/brand/gowon-mark.png" alt="" width={40} height={20} />
      <span className="brand-gw">GOWON</span>
      <div className="brand-name">프로젝트 허브</div>
    </Link>
  );
}
