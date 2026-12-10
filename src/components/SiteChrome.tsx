'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * 공개 화면(소개, 요금제, 로그인) 공통 머리말과 꼬리말 — 홈페이지(gowon.co.kr)와 같은 꼴.
 * 워드마크는 「GOWON 프로젝트 허브」. 꼬리말에는 사업장 주소를 적지 않는다(2026-12-11 지시).
 */

/** 데모 보기 — 회원가입 없이 데모 조직에 읽기 전용으로 들어간다. 실패하면 로그인 화면으로 */
export function useDemo() {
  const [entering, setEntering] = useState(false);
  async function demo() {
    setEntering(true);
    const r = await fetch('/api/auth/guest', { method: 'POST' }).catch(() => null);
    location.href = r && r.ok ? '/dashboard' : '/login?manual=1';
  }
  return { entering, demo };
}

export function DemoButton({ variant = 'blue', size }: { variant?: 'blue' | 'white'; size?: 'sm' }) {
  const { entering, demo } = useDemo();
  return (
    <button type="button" className={`sbtn sbtn-${variant}${size ? ' sbtn-' + size : ''}`} onClick={demo} disabled={entering}>
      {entering ? '데모 여는 중' : '데모 보기'}{!entering && <ArrowRight aria-hidden />}
    </button>
  );
}

export function SiteBrand({ href = '/' }: { href?: string }) {
  return (
    <Link href={href} className="site-brand" aria-label="GOWON 프로젝트 허브 첫 화면">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/gowon-mark.png" alt="" width={44} height={21} />
      <b>GOWON</b><span>프로젝트 허브</span>
    </Link>
  );
}

const NAV = [
  { href: '/#suite', label: '여섯 가지 기능' },
  { href: '/#features', label: '수행 관리' },
  { href: '/pricing', label: '요금제' },
  { href: '/#faq', label: '자주 묻는 질문' },
];

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-hdr">
      <div className="site-in">
        <SiteBrand />
        <nav className="site-gnb" aria-label="주 메뉴">
          {NAV.map((n) => <Link key={n.href} href={n.href} aria-current={current === n.href ? 'page' : undefined}>{n.label}</Link>)}
        </nav>
        <div className="site-act">
          <Link href="/login?manual=1" className="sbtn sbtn-ghost sbtn-sm hide-xs">로그인</Link>
          <DemoButton size="sm" />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="site-in">
        <div className="top">
          <div>
            <SiteBrand />
            <p>제안 준비와 사업 수행을 한 계정으로 관리하는 업무 도구입니다. 주식회사 고원이 운영합니다.</p>
          </div>
          <div>
            <h4>SERVICE</h4>
            <ul>
              <li><Link href="/#suite">여섯 가지 기능</Link></li>
              <li><Link href="/#features">수행 관리</Link></li>
              <li><Link href="/pricing">요금제</Link></li>
            </ul>
          </div>
          <div>
            <h4>SUPPORT</h4>
            <ul>
              <li><Link href="/login?manual=1">로그인</Link></li>
              <li><Link href="/#faq">자주 묻는 질문</Link></li>
              <li><Link href="/terms">이용약관</Link></li>
              <li><Link href="/privacy">개인정보 처리방침</Link></li>
            </ul>
          </div>
          <div>
            <h4>GOWON</h4>
            <ul>
              <li><a href="https://www.gowon.co.kr" target="_blank" rel="noreferrer">회사 소개</a></li>
              <li><a href="mailto:gowonceo@gmail.com">gowonceo@gmail.com</a></li>
            </ul>
          </div>
        </div>
        <div className="biz"><span>주식회사 고원</span><span>사업자등록번호 231-87-03617</span></div>
        <p className="copy">© 2026 GOWON Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}
