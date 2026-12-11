import type { Metadata } from 'next';
import Link from 'next/link';
import { PLANS, PAYMENTS_LIVE } from '@/lib/billing';
import { seatClaim, freeTrialClaim } from '@/lib/planClaims';
import CheckoutButton from './CheckoutButton';
import { Check } from 'lucide-react';
import { SiteHeader, SiteFooter } from '@/components/SiteChrome';

export const metadata: Metadata = {
  title: '요금제 — GOWON 프로젝트 허브',
  description: 'GOWON 프로젝트 허브 요금제. Basic, Pro, Enterprise 요금제별로 WBS, 획득가치 관리(EVM), 요구사항 추적(RTM), 산출물 결재, 테스트 관리를 제공합니다.',
};

// 결제 연동 점검 버튼은 공개 화면에 노출하지 않는다(2026-12-11 대표 지시). 점검이 필요하면 이 값만 true 로.
const SHOW_CHECKOUT_TEST = false;

export default function PricingPage() {
  // 무료 체험 문구는 근거(env)가 있을 때만 노출한다 — 화면이 좌석 수를 하드코딩하지 않는다.
  const freeTrial = freeTrialClaim();
  return (
    <div className="site pr-page">
      <style>{PR_CSS}</style>
      <a href="#main-content" className="skip-link">본문으로 건너뛰기</a>
      <SiteHeader current="/pricing" />

      <main id="main-content">
        {/* 첫 화면(홈페이지와 같은 남색 판) */}
        <div className="pr-shell">
          <section className="pr-hero" aria-labelledby="pr-t">
            <p className="pr-eyebrow">PRICING</p>
            <h1 id="pr-t">요금제</h1>
            <p className="pr-lead">
              WBS, 획득가치 관리(EVM), 요구사항 추적, 산출물 결재, 테스트 관리를 조직 규모에 따라 요금제별로 제공합니다.{freeTrial ? ` ${freeTrial}.` : ''}
            </p>
            <p className="pr-sub">연간 결제 기준, 부가세 별도. 월간 결제는 약 20% 높습니다.</p>
            {!PAYMENTS_LIVE && (<p className="pr-badge">결제 기능은 준비 중이며, 현재 무료 데모로 제공합니다.</p>)}
          </section>
        </div>

        {/* 요금제 3단계 */}
        <section aria-label="요금제" className="pr-grid">
          {PLANS.map((t) => (
            <div key={t.name} className={`pr-card${t.highlight ? ' hl' : ''}`}>
              <div className="pr-head">
                <div className="pr-name">{t.name}</div>
                <span className={`pr-note${t.highlight ? ' hl' : ''}`}>{t.note}</span>
              </div>
              <div className="pr-price">
                <b>{t.price}</b>
                {t.unit && <span>{t.unit}</span>}
              </div>
              <p className="pr-desc">{t.desc}</p>
              <div className="pr-seat">{/^좌석/.test(seatClaim(t.id)) ? seatClaim(t.id) : `좌석 ${seatClaim(t.id)}`}</div>
              <Link href={t.href} className={`sbtn ${t.highlight ? 'sbtn-blue' : 'sbtn-ghost'} pr-cta`}>{t.cta}</Link>
              {SHOW_CHECKOUT_TEST && !PAYMENTS_LIVE && t.id !== 'enterprise' && <CheckoutButton planId={t.id} planName={t.name} />}
              <ul className="pr-feat">
                {t.features.map((f) => (
                  <li key={f}><Check aria-hidden /><span>{f}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* 안내 */}
        <section className="pr-info-wrap">
          <div className="pr-info">
            <b>도입 안내</b>
            <p>연간 약정 시 할인이 적용됩니다. 공공기관은 디지털서비스 전문계약(수의계약) 또는 나라장터 조달로 도입할 수 있습니다.
            결제 조건과 요금제별 세부 사항은 도입 문의 시 안내합니다. 현재 무료 데모로 전체 기능을 제공합니다.</p>
            <p className="pr-links"><Link href="/terms">이용약관</Link><span aria-hidden="true">|</span><Link href="/privacy">개인정보 처리방침</Link></p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

const PR_CSS = `
.pr-shell{max-width:1440px;margin:0 auto;padding:12px 24px 0}
.pr-hero{position:relative;overflow:hidden;border-radius:32px;color:#fff;text-align:center;padding:88px 24px 176px;
  background:radial-gradient(60% 70% at 78% 30%,rgba(12,102,228,.42) 0%,rgba(12,102,228,0) 70%),linear-gradient(160deg,var(--navy-2) 0%,var(--navy) 55%,var(--navy-3) 100%)}
.pr-hero::after{content:'';position:absolute;left:0;right:0;top:0;height:3px;background:var(--spectrum)}
.pr-eyebrow{display:inline-flex;align-items:center;gap:10px;font-family:var(--logo);font-weight:700;font-size:13px;letter-spacing:.2em;color:var(--sky);margin:0}
.pr-eyebrow::before{content:'';width:28px;height:2px;background:currentColor;border-radius:2px}
.pr-hero h1{font-size:clamp(34px,4.4vw,56px);font-weight:900;letter-spacing:-.035em;line-height:1.2;margin:22px 0 0}
.pr-lead{font-size:clamp(16px,1.5vw,18px);line-height:1.8;color:#C3CAE0;max-width:720px;margin:22px auto 0}
.pr-sub{font-size:14px;color:#9AA3C4;margin:14px 0 0}
.pr-badge{display:inline-block;margin:16px 0 0;font-size:13.5px;font-weight:700;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);padding:7px 14px;border-radius:999px}
.pr-grid{position:relative;z-index:2;max-width:1200px;margin:-120px auto 0;padding:0 24px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;align-items:stretch}
.pr-card{display:flex;flex-direction:column;background:#fff;border-radius:20px;padding:30px 28px;border:1px solid var(--border);box-shadow:0 24px 48px -18px rgba(7,11,58,.28),0 2px 6px rgba(7,11,58,.06)}
.pr-card.hl{border:2px solid var(--brand)}
.pr-head{display:flex;align-items:center;justify-content:space-between;gap:10px}
.pr-name{font-size:21px;font-weight:800;letter-spacing:-.02em}
.pr-note{font-size:12.5px;font-weight:700;padding:3px 10px;border-radius:999px;background:var(--surface-3);color:var(--text-2);white-space:nowrap}
.pr-note.hl{background:var(--brand-50);color:var(--brand-600)}
.pr-price{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;margin:18px 0 4px}
.pr-price b{font-size:34px;font-weight:800;letter-spacing:-.03em;line-height:1.2}
.pr-price span{font-size:14px;color:var(--text-3);font-weight:500}
.pr-desc{font-size:15px;color:var(--text-2);line-height:1.65;margin:8px 0 10px;min-height:50px}
.pr-seat{font-size:14px;color:var(--text-3);font-weight:500;margin-bottom:18px}
.pr-cta{width:100%;margin-bottom:20px}
.pr-feat{list-style:none;display:grid;gap:10px;margin:0;padding:18px 0 0;border-top:1px solid var(--border)}
.pr-feat li{display:flex;gap:10px;font-size:14.5px;color:var(--text-2);line-height:1.55}
.pr-feat svg{width:16px;height:16px;color:var(--brand);flex:none;margin-top:3px}
.pr-info-wrap{max-width:860px;margin:0 auto;padding:56px 24px 104px}
.pr-info{background:var(--bg-2,#F4F6FA);border-radius:20px;padding:28px 30px;font-size:15px;color:var(--text-2);line-height:1.8}
.pr-info b{display:block;color:var(--text-1);font-size:17px;margin-bottom:6px}
.pr-info p{margin:0}
.pr-links{margin-top:12px!important;font-size:14px}
.pr-links a{color:var(--brand);font-weight:700}
.pr-links span{margin:0 10px;color:var(--text-4)}
@media (max-width:980px){.pr-grid{grid-template-columns:1fr;max-width:560px}}
@media (max-width:640px){.pr-shell{padding:8px 8px 0}.pr-hero{border-radius:24px;padding:64px 20px 150px}.pr-grid{padding:0 12px;margin-top:-110px}.pr-card{padding:26px 22px}.pr-info-wrap{padding:40px 12px 72px}.pr-info{padding:22px 20px}}
`;
