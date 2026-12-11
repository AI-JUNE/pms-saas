'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import {
  FileSearch, Compass, FileText, ShieldCheck, LayoutDashboard, TrendingUp, Layers, ScanSearch, FileCheck2,
  GitBranch, CalendarRange, Bug, Stamp, ListTree, Users, BarChart3, ArrowRight, Check, Gauge,
  Workflow, History, Smartphone, Server, Target, ClipboardCheck, Lock, Play,
} from 'lucide-react';
import { SiteHeader, SiteFooter, DemoButton } from '@/components/SiteChrome';

/**
 * 소개 페이지 — 2026-12-11 고원 브랜드 개편(대표: "별도 제품처럼 보인다, 고원 홈페이지와 같은 모습으로").
 * 홈페이지(gowon.co.kr)의 남색 첫 화면, 파란 기본 버튼, 둥근 카드, 머리말과 꼬리말을 따른다.
 *
 * 문구 원칙: 기능 서술만 쓴다. 성과와 정확도 수치를 넣지 않는다(제안 서비스는 출력 품질을 실측하지 않았다).
 * 화면 예시의 숫자는 모두 "예시 화면" 표기를 붙인다. 가운데 점을 구분 기호로 쓰지 않는다.
 */

const css = `
.lp{--ink:#172B4D;--ink-2:#44546F;--ink-3:#626F86;--line:#DFE3EA;--bg-2:#F4F6FA;--blue:#0C66E4;--blue-d:#0A4FB3;--blue-l:#E9F2FF;
  --teal:#1D8FA8;--ok:#216E4E;--warn:#B65C02;--risk:#C9372C;--violet:#6E5DC6;
  --wrap:1200px;--sh-1:0 24px 48px -18px rgba(7,11,58,.32),0 2px 6px rgba(7,11,58,.06);
  color:var(--ink);background:#fff;font-size:17px;line-height:1.7}
.lp *{box-sizing:border-box}
.lp .wrap{max-width:calc(var(--wrap) + 80px);margin:0 auto;padding:0 40px}
.lp .num{font-variant-numeric:tabular-nums}
.lp .eyebrow{display:inline-flex;align-items:center;gap:10px;font-family:var(--logo);font-weight:700;font-size:13px;letter-spacing:.2em;color:var(--blue)}
.lp .eyebrow::before{content:'';width:28px;height:2px;background:currentColor;border-radius:2px}
.lp h2{font-size:clamp(28px,3.4vw,44px);font-weight:800;letter-spacing:-.03em;line-height:1.3;margin:20px 0 0;text-wrap:balance}
.lp .lead{color:var(--ink-2);font-size:clamp(16px,1.4vw,18px);line-height:1.8;margin:20px 0 0;max-width:62ch;text-wrap:balance}
.lp .center{text-align:center}.lp .center .lead{margin-left:auto;margin-right:auto}
.lp section{padding:120px 0}
.lp section[id]{scroll-margin-top:80px}
.lp .alt{background:var(--bg-2)}
.lp :where(p,h1,h3,h4,ul){margin:0}

/* 나타남: 기본은 보임, 스크립트가 .anim 을 붙인 뒤에만 숨겼다가 보인다 */
.lp [data-reveal]{transition:opacity .7s ease,transform .7s ease}
.lp.anim [data-reveal]:not(.rvl){opacity:0;transform:translateY(24px)}

/* 첫 화면(홈페이지와 같은 남색 판) */
.hero-shell{max-width:1440px;margin:0 auto;padding:12px 24px 0}
.lp .lp-hero{position:relative;overflow:hidden;border-radius:32px;color:#fff;padding:96px 0 220px;
  background:radial-gradient(60% 70% at 78% 30%,rgba(12,102,228,.42) 0%,rgba(12,102,228,0) 70%),radial-gradient(40% 50% at 10% 100%,rgba(123,91,166,.28) 0%,rgba(123,91,166,0) 70%),linear-gradient(160deg,var(--navy-2) 0%,var(--navy) 55%,var(--navy-3) 100%)}
.lp-hero::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(70% 80% at 50% 30%,#000 0%,transparent 80%);mask-image:radial-gradient(70% 80% at 50% 30%,#000 0%,transparent 80%)}
.lp-hero::after{content:'';position:absolute;left:0;right:0;top:0;height:3px;background:var(--spectrum);opacity:.9}
.lp-hero .wrap{position:relative;z-index:1;text-align:center}
.lp-hero .eyebrow{color:var(--sky)}
.lp-hero h1{font-size:clamp(34px,4.8vw,60px);font-weight:900;letter-spacing:-.035em;line-height:1.2;margin:26px auto 0;max-width:900px;text-wrap:balance}
.lp-hero .lead{color:#C3CAE0;margin:26px auto 0;font-size:clamp(16px,1.5vw,19px);max-width:640px}
.lp-cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:40px}
.chips{margin:36px auto 0;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;list-style:none;padding:0}
.chips li{padding:7px 14px;border:1px solid rgba(255,255,255,.18);border-radius:999px;font-size:14px;color:#C3CAE0;background:rgba(255,255,255,.04)}

/* 제품 화면(예시) — 첫 화면 아래에 걸친다 */
.lp-shot{position:relative;z-index:2;max-width:1080px;margin:-170px auto 0;padding:0 24px}
.shot-note{text-align:center;font-size:13.5px;color:var(--ink-3);margin-top:14px}
.mock{background:#fff;border:1px solid var(--line);border-radius:20px;box-shadow:var(--sh-1);overflow:hidden;text-align:left}
.mock .tbar{display:flex;align-items:center;gap:8px;padding:12px 18px;border-bottom:1px solid var(--line);background:#fff;font-size:13px;color:var(--ink-3);font-weight:500}
.mock .tbar img{width:26px;height:auto}
.mock .tbar b{color:var(--ink);font-weight:700}
.mock .tbar em{margin-left:auto;font-style:normal;font-size:12px;font-weight:700;color:var(--blue);background:var(--blue-l);padding:3px 10px;border-radius:999px;white-space:nowrap}
.mock .body{padding:20px;background:#F7F8F9}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.kpi{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;align-items:center;gap:12px;min-width:0}
.lp .kpi{animation:none;box-shadow:none}.lp .kpi::after{display:none}.lp .kpi:hover{transform:none}
.kpi .k{font-size:12.5px;color:var(--ink-3);font-weight:500;line-height:1.4}
.kpi .v{font-size:22px;font-weight:800;letter-spacing:-.02em;margin-top:2px;line-height:1.3}
.kpi .d{font-size:12px;font-weight:700;margin-top:2px;line-height:1.4}
.kpi .d.ok{color:var(--ok)}.kpi .d.warn{color:var(--warn)}
.ring{width:46px;height:46px;flex:none;transform:rotate(-90deg)}
.ring circle{fill:none;stroke-width:5}
.ring .bg{stroke:#EDF0F4}
.ring .fg{stroke-linecap:round;stroke-dasharray:113.1;stroke-dashoffset:113.1;transition:stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1) .2s}
.rvl .ring .fg,.lp:not(.anim) .ring .fg{stroke-dashoffset:var(--off)}
.drow{display:grid;grid-template-columns:1.5fr 1fr;gap:12px;margin-top:12px}
.panel{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px 16px;min-width:0}
.panel .pt{display:flex;align-items:center;justify-content:space-between;font-size:14px;font-weight:700;color:var(--ink)}
.panel .pt em{font-style:normal;font-size:12px;color:var(--ink-3);font-weight:500}
.legend{display:flex;gap:14px;font-size:12px;color:var(--ink-3);font-weight:500;margin-top:8px}
.legend i{display:inline-block;width:14px;height:3px;border-radius:2px;margin-right:5px;vertical-align:middle}
.chart{width:100%;height:150px;margin-top:6px;display:block}
.chart .grid line{stroke:#EEF1F5;stroke-width:1}
.chart .plan{fill:none;stroke:#AEB9C8;stroke-width:2;stroke-dasharray:5 5}
.chart .act{fill:none;stroke:var(--blue);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:600;stroke-dashoffset:600;transition:stroke-dashoffset 1.8s cubic-bezier(.3,.6,.2,1) .3s}
.chart .area{opacity:0;transition:opacity 1s ease 1.2s}
.chart .dot{fill:#fff;stroke:var(--blue);stroke-width:2.6;opacity:0;transition:opacity .4s ease 1.9s}
.rvl .chart .act,.lp:not(.anim) .chart .act{stroke-dashoffset:0}
.rvl .chart .area,.rvl .chart .dot,.lp:not(.anim) .chart .area,.lp:not(.anim) .chart .dot{opacity:1}
.task{display:flex;align-items:center;gap:11px;padding:10px 0;border-top:1px solid #F0F2F5}
.task:first-of-type{border-top:0;margin-top:6px}
.task .ti{width:32px;height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;flex:none}
.task .ti.t1{background:var(--blue-l);color:var(--blue)}.task .ti.t2{background:#E3F5F8;color:var(--teal)}.task .ti.t3{background:#F3F0FF;color:var(--violet)}
.task .tn{flex:1;min-width:0}
.task .tn b{display:block;font-size:13.5px;font-weight:700;line-height:1.4}
.task .tn span{display:block;font-size:12px;color:var(--ink-3);margin-top:1px;line-height:1.4}
.tag{font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;white-space:nowrap}
.tag.r{background:#FFECEB;color:var(--risk)}.tag.a{background:#FFF4E5;color:var(--warn)}.tag.b{background:var(--blue-l);color:var(--blue-d)}
@media(max-width:860px){.kpis{grid-template-columns:repeat(2,1fr)}.drow{grid-template-columns:1fr}}
@media(max-width:520px){.kpi{padding:12px;gap:9px}.kpi .ring{width:34px;height:34px}.kpi .v{font-size:19px}.kpi .k{font-size:12px}.mock .body{padding:12px}.mock .tbar{padding:10px 12px}.mock .tbar .t-sub{display:none}}

/* 주요 기능 */
.six{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:64px;list-style:none;padding:0}
.fn{position:relative;display:flex;flex-direction:column;height:100%;padding:30px 28px 28px;border-radius:20px;background:#fff;border:1px solid var(--line);color:inherit;transition:transform .2s,box-shadow .2s,border-color .2s}
.fn:hover{transform:translateY(-4px);border-color:#B3D0FB;box-shadow:0 22px 40px -22px rgba(12,102,228,.4)}
.fn .top{display:flex;align-items:center;justify-content:space-between}
.fn .n{font-family:var(--logo);font-weight:700;font-size:13px;color:var(--ink-3);letter-spacing:.08em}
.fn .st{font-size:12.5px;font-weight:700;padding:3px 10px;border-radius:999px;background:var(--bg-2);color:var(--ink-2)}
.fn .st.after{background:var(--blue-l);color:var(--blue-d)}
.fn .ic{margin-top:20px;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:linear-gradient(140deg,var(--blue-l),#F3EEFF);color:var(--blue)}
.fn h3{margin-top:20px;font-size:20px;font-weight:800;letter-spacing:-.02em;line-height:1.4}
.fn p{margin-top:10px;font-size:15.5px;line-height:1.7;color:var(--ink-2)}
.fn .go{margin-top:auto;padding-top:18px;display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:700;color:var(--blue)}
@media(max-width:980px){.six{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.six{grid-template-columns:1fr}}

/* 카드(홈페이지 서비스 카드 꼴) */
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:64px}
@media(max-width:980px){.grid3{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.grid3{grid-template-columns:1fr}}
.card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:30px 28px}
.card .ci{width:52px;height:52px;border-radius:16px;background:var(--blue-l);color:var(--blue);display:flex;align-items:center;justify-content:center}
.card h3{font-size:19px;font-weight:800;letter-spacing:-.02em;line-height:1.4;margin-top:20px}
.card p{font-size:15.5px;line-height:1.7;color:var(--ink-2);margin-top:8px}


/* 좌우 배치 */
.split{display:grid;grid-template-columns:1.1fr 1fr;gap:64px;align-items:center}
@media(max-width:980px){.split{grid-template-columns:1fr;gap:40px}}
.ticks{list-style:none;padding:0;margin-top:28px;display:grid;gap:14px}
.ticks li{display:flex;gap:12px;font-size:16px;line-height:1.7;color:var(--ink-2)}
.ticks li .ck{flex:none;width:22px;height:22px;border-radius:50%;background:var(--blue-l);color:var(--blue);display:flex;align-items:center;justify-content:center;margin-top:3px}
.ticks li b{color:var(--ink)}

/* 간트(예시) */
.gantt{position:relative;background:#fff;border:1px solid var(--line);border-radius:20px;padding:16px 18px;box-shadow:var(--sh-1)}
.gantt .gh{display:flex;align-items:center;justify-content:space-between;font-size:14px;font-weight:700;margin-bottom:10px}
.gantt .gh em{font-style:normal;font-size:12px;font-weight:700;color:var(--blue);background:var(--blue-l);padding:3px 10px;border-radius:999px}
.gantt .gbody{position:relative}
.gantt .scale{display:grid;grid-template-columns:110px repeat(4,1fr);font-size:12px;color:var(--ink-3);font-weight:700;padding-bottom:8px;border-bottom:1px solid var(--line)}
.gantt .scale span:first-child{color:transparent}
.gr{display:grid;grid-template-columns:110px 1fr;align-items:center;height:46px;border-bottom:1px dashed #EEF1F5}
.gr .lb{font-size:13px;font-weight:700;color:var(--ink-2);display:flex;align-items:center;gap:7px;line-height:1.3}
.gr .lb svg{color:var(--ink-3);flex:none}
.gr .tr{position:relative;height:100%}
.gbar{position:absolute;top:13px;height:20px;border-radius:6px;background:var(--blue);transform-origin:left center;transform:scaleX(0);transition:transform 1.1s cubic-bezier(.3,.6,.2,1) var(--d);display:flex;align-items:center;justify-content:flex-end;padding-right:7px;color:#fff;font-size:11px;font-weight:700}
.gbar.base{background:transparent;border:1.5px dashed #B9C3D1;top:9px;height:28px;transform:none;transition:none}
.gbar.c2{background:#388BFF}.gbar.c3{background:var(--teal)}.gbar.c4{background:#8590A2}
.rvl .gbar,.lp:not(.anim) .gbar{transform:scaleX(1)}
.ms{position:absolute;top:16px;width:13px;height:13px;background:#F0A23C;transform:rotate(45deg);border-radius:2px;margin-left:-6px}
.today{position:absolute;top:0;bottom:0;left:calc(110px + (100% - 110px) * .58);width:2px;background:var(--risk);opacity:.75}
.today::before{content:'오늘';position:absolute;top:-2px;left:6px;font-size:11px;font-weight:700;color:var(--risk)}

/* 운영 방식 */
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:64px}
@media(max-width:980px){.steps{grid-template-columns:1fr}}
.step{background:#fff;border:1px solid var(--line);border-radius:20px;padding:30px 28px;position:relative;overflow:hidden}
.step::before{content:'';position:absolute;left:0;top:0;right:0;height:4px}
.step:nth-child(1)::before{background:linear-gradient(90deg,#F0A23C,#E8527E)}
.step:nth-child(2)::before{background:linear-gradient(90deg,#C0479A,#7B5BA6)}
.step:nth-child(3)::before{background:linear-gradient(90deg,#3E8FCB,#46B98A)}
.step .sh{display:flex;align-items:center;gap:14px}
.step .si{width:48px;height:48px;border-radius:14px;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:center;flex:none}
.step .sn{font-family:var(--logo);font-size:12px;font-weight:700;letter-spacing:.12em;color:var(--ink-3)}
.step h3{font-size:19px;font-weight:800;letter-spacing:-.02em;margin-top:2px}
.step p{font-size:15.5px;line-height:1.7;color:var(--ink-2);margin-top:16px}
.step .out{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px}
.step .out span{font-size:13px;font-weight:600;color:var(--ink-2);background:var(--bg-2);border-radius:999px;padding:4px 11px}

/* 역할과 운영 */
.roles{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:64px}
@media(max-width:980px){.roles{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.roles{grid-template-columns:1fr}}
.role{background:#fff;border:1px solid var(--line);border-radius:20px;padding:28px 26px}
.role .ri{width:44px;height:44px;border-radius:14px;background:var(--blue-l);color:var(--blue);display:flex;align-items:center;justify-content:center}
.role h4{font-size:18px;font-weight:800;margin-top:18px}
.role p{font-size:15px;line-height:1.7;color:var(--ink-2);margin-top:8px}
.role.op .ri{background:var(--bg-2);color:var(--ink)}
.lp-note{font-size:14px;color:var(--ink-3);text-align:center;margin-top:28px;line-height:1.7}

/* 자주 묻는 질문 */
.faq{max-width:860px;margin:56px auto 0;display:grid;gap:10px}
.faq details{background:#fff;border:1px solid var(--line);border-radius:14px;padding:0 24px}
.faq details[open]{border-color:#B3D0FB}
.faq summary{list-style:none;cursor:pointer;padding:20px 0;font-size:16.5px;font-weight:700;display:flex;justify-content:space-between;align-items:center;gap:16px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:'';width:9px;height:9px;border-right:2px solid var(--ink-3);border-bottom:2px solid var(--ink-3);transform:rotate(45deg);transition:transform .2s;flex:none;margin-top:-4px}
.faq details[open] summary::after{transform:rotate(-135deg);margin-top:4px}
.faq .ans{font-size:15.5px;line-height:1.8;color:var(--ink-2);padding:0 0 22px}

/* 마무리(홈페이지 문의 판 꼴) */
.final{max-width:1440px;margin:0 auto;padding:0 24px 120px}
.final .box{border-radius:32px;overflow:hidden;position:relative;color:#fff;padding:88px 32px;text-align:center;background:radial-gradient(60% 90% at 50% 0%,rgba(12,102,228,.4) 0%,rgba(12,102,228,0) 70%),linear-gradient(160deg,var(--navy-2) 0%,var(--navy) 60%,var(--navy-3) 100%)}
.final .box::after{content:'';position:absolute;left:0;right:0;top:0;height:3px;background:var(--spectrum)}
.final h2{color:#fff;margin:0}
.final p{color:#C3CAE0;font-size:17px;line-height:1.8;margin:18px auto 0;max-width:52ch}

@media(max-width:1180px){.lp section{padding:104px 0}}
@media(max-width:640px){
  .lp .wrap{padding:0 20px}
  .lp section{padding:80px 0}
  .hero-shell{padding:8px 8px 0}
  .lp .lp-hero{border-radius:24px;padding:64px 0 180px}
  .lp-shot{margin-top:-150px;padding:0 12px}
  .six,.grid3,.steps,.roles{margin-top:44px}
  .final{padding:0 8px 80px}.final .box{border-radius:24px;padding:64px 20px}
  .gantt{padding:14px 12px}
  .gantt .scale,.gr{grid-template-columns:84px 1fr}
  .today{left:calc(84px + (100% - 84px) * .58)}
  .gr .lb{font-size:12px}
}
@media(prefers-reduced-motion:reduce){.lp *,.lp *::before,.lp *::after{animation:none!important;transition-duration:.001s!important;transition-delay:0s!important}.lp.anim [data-reveal]:not(.rvl){opacity:1;transform:none}}
`;

/** 원형 지표 — pct(0~100) 만큼 채움. 둘레 2πr = 113.1 (r=18) */
const Ring = ({ pct, color }: { pct: number; color: string }) => (
  <svg className="ring" viewBox="0 0 46 46" aria-hidden="true">
    <circle className="bg" cx="23" cy="23" r="18" />
    <circle className="fg" cx="23" cy="23" r="18" style={{ stroke: color, ['--off' as string]: String(113.1 * (1 - pct / 100)) }} />
  </svg>
);

/* 주간 누적 진척(계획 대비 실적) — 7주. 좌표는 viewBox 420x150 */
const PLAN = [18, 30, 42, 54, 66, 78, 90];
const ACT = [16, 27, 41, 50, 63, 76, 84];
const pts = (a: number[]) => a.map((v, i) => `${20 + i * 63},${140 - v * 1.3}`).join(' ');

const DashMock = ({ uid }: { uid: string }) => (
  <div className="mock" role="img" aria-label="예시 화면: 프로젝트 대시보드. 진행 프로젝트, 일정 성과지수, 원가 성과지수, 평균 진척, 주간 진척 추이, 마감 임박 업무. 숫자는 예시입니다.">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <div className="tbar"><img src="/brand/gowon-mark.png" alt="" width={26} height={13} /><b>GOWON 프로젝트 허브</b><span className="t-sub">대시보드</span><em>예시 화면</em></div>
    <div className="body">
      <div className="kpis">
        <div className="kpi"><Ring pct={75} color="var(--blue)" /><div><div className="k">진행 프로젝트</div><div className="v num"><span data-count="12">12</span></div><div className="d ok">정상 9건</div></div></div>
        <div className="kpi"><Ring pct={88} color="#22A06B" /><div><div className="k">일정 성과지수 SPI</div><div className="v num"><span data-count="1.04" data-dec="2">1.04</span></div><div className="d ok">계획보다 앞섬</div></div></div>
        <div className="kpi"><Ring pct={70} color="#F0A23C" /><div><div className="k">원가 성과지수 CPI</div><div className="v num"><span data-count="0.97" data-dec="2">0.97</span></div><div className="d warn">점검 대상 2건</div></div></div>
        <div className="kpi"><Ring pct={68} color="var(--teal)" /><div><div className="k">평균 진척률</div><div className="v num"><span data-count="68" data-suffix="%">68%</span></div><div className="d ok">전주보다 5%p</div></div></div>
      </div>
      <div className="drow">
        <div className="panel">
          <div className="pt">주간 누적 진척 <em>최근 7주</em></div>
          <div className="legend"><span><i style={{ background: 'var(--blue)' }} />실적</span><span><i style={{ background: '#AEB9C8' }} />계획</span></div>
          <svg className="chart" viewBox="0 0 420 150" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id={uid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0C66E4" stopOpacity=".18" /><stop offset="1" stopColor="#0C66E4" stopOpacity="0" /></linearGradient></defs>
            <g className="grid">{[20, 60, 100, 140].map((y) => <line key={y} x1="0" x2="420" y1={y} y2={y} />)}</g>
            <polygon className="area" style={{ fill: `url(#${uid})` }} points={`20,140 ${pts(ACT)} 398,140`} />
            <polyline className="plan" points={pts(PLAN)} />
            <polyline className="act" points={pts(ACT)} />
            <circle className="dot" cx="398" cy={140 - 84 * 1.3} r="5" />
          </svg>
        </div>
        <div className="panel">
          <div className="pt">마감 임박과 승인 대기</div>
          <div className="task"><span className="ti t1"><Layers size={16} /></span><span className="tn"><b>아키텍처 설계</b><span>설계 단계 산출물</span></span><span className="tag r">기한 경과</span></div>
          <div className="task"><span className="ti t2"><ScanSearch size={16} /></span><span className="tn"><b>현황 분석</b><span>분석 단계 업무</span></span><span className="tag a">D-5</span></div>
          <div className="task"><span className="ti t3"><FileCheck2 size={16} /></span><span className="tn"><b>설계서 검토</b><span>산출물 승인</span></span><span className="tag b">승인 대기</span></div>
        </div>
      </div>
    </div>
  </div>
);

const GanttMock = () => (
  <div className="gantt" role="img" aria-label="예시 화면: 일정표. 기준선, 진척 막대, 마일스톤, 오늘 기준선">
    <div className="gh">일정표 <em>예시 화면</em></div>
    <div className="gbody">
      <div className="scale"><span>단계</span><span>5월</span><span>6월</span><span>7월</span><span>8월</span></div>
      <div className="today" />
      <div className="gr"><div className="lb"><ListTree size={14} />요구사항 정의</div><div className="tr"><div className="gbar base" style={{ left: '1%', width: '24%' }} /><div className="gbar" style={{ left: '2%', width: '24%', ['--d' as string]: '.1s' }}>100%</div></div></div>
      <div className="gr"><div className="lb"><Layers size={14} />설계</div><div className="tr"><div className="gbar base" style={{ left: '18%', width: '26%' }} /><div className="gbar c2" style={{ left: '20%', width: '29%', ['--d' as string]: '.3s' }}>90%</div><div className="ms" style={{ left: '49%' }} /></div></div>
      <div className="gr"><div className="lb"><GitBranch size={14} />개발</div><div className="tr"><div className="gbar base" style={{ left: '38%', width: '36%' }} /><div className="gbar c3" style={{ left: '40%', width: '38%', ['--d' as string]: '.5s' }}>62%</div></div></div>
      <div className="gr"><div className="lb"><ClipboardCheck size={14} />시험과 검수</div><div className="tr"><div className="gbar base" style={{ left: '70%', width: '25%' }} /><div className="gbar c4" style={{ left: '72%', width: '26%', ['--d' as string]: '.7s' }}>10%</div></div></div>
    </div>
  </div>
);

/**
 * 주요 기능 — 수주 전(제안)과 수주 후(수행, 성과) 업무 영역 순서.
 * 문구 기준: docs/화면확인/ds1211-redesign/문구_기준.md (업계 용어, 명사구 제목, 평서형 한두 문장, 성과 수치 없음).
 */
const MODULES = [
  { ic: FileSearch, stage: '수주 전', t: '제안요청서 분석', href: '/apps/analysis', d: '제안요청서에서 요구사항, 평가 항목과 배점, 리스크 요인을 추출해 대응 목록으로 정리합니다.' },
  { ic: Compass, stage: '수주 전', t: '제안 전략', href: '/apps/strategy', d: '경쟁 구도와 발주처 요구를 분석해 수주 전략과 차별화 요소를 도출합니다.' },
  { ic: FileText, stage: '수주 전', t: '제안서 작성', href: '/apps/authoring', d: '제안서와 발표 자료 초안, 발표 대본, 예상 질의응답을 생성합니다.' },
  { ic: ShieldCheck, stage: '수주 전', t: '제안 품질 검토', href: '/apps/quality', d: '평가 기준 대비 제안서의 누락 항목과 보완 사항을 점검합니다.' },
  { ic: LayoutDashboard, stage: '수주 후', t: '사업 수행 관리', href: '/dashboard', d: 'WBS, 일정, 요구사항, 이슈, 산출물 결재를 사업 단위로 관리합니다.' },
  { ic: TrendingUp, stage: '수주 후', t: '고객 성과 관리', href: '/apps/performance', d: '구축 이후 방문 기록, 인터뷰, 운영 통계를 고객별로 축적합니다.' },
];

const mgmt = [
  { ic: BarChart3, t: '현황 자동 집계', d: '업무, 이슈, 리스크, 진척 입력값이 대시보드와 주간보고에 반영되어 담당자별 자료 취합이 필요하지 않습니다.' },
  { ic: Gauge, t: '성과 편차 관리', d: '공수 기반 획득가치 관리(EVM)로 SPI와 CPI를 산출하고 기준선 대비 편차 구간을 표시합니다.' },
  { ic: History, t: '결재 이력 보존', d: '산출물 버전, 결재 이력, 작업 기록을 함께 저장해 감리와 품질 점검 자료로 활용합니다.' },
];

const caps = [
  { ic: Layers, t: '프로젝트와 단계', d: '단계별 순서와 색상으로 사업 구조를 정의합니다. 업무가 연결된 단계는 삭제를 제한합니다.' },
  { ic: ListTree, t: '요구사항 추적(RTM)', d: '요구사항을 업무, 시험, 산출물과 양방향으로 연결해 누락과 검증 공백을 표시합니다.' },
  { ic: Workflow, t: 'WBS와 획득가치 관리(EVM)', d: '계층형 WBS와 공수 기준으로 PV, EV, AC를 계산하고 SPI, CPI를 산출합니다.' },
  { ic: CalendarRange, t: '일정 관리(간트)', d: '선후행 관계, 마일스톤, 임계 경로, 기준선을 간트 차트에 표시합니다.' },
  { ic: Bug, t: '이슈, 리스크, 시험', d: '결함과 이슈 관리, 발생 가능성과 영향도 기반 리스크 평가, 단계별 시험 승인을 지원합니다.' },
  { ic: Stamp, t: '산출물 결재와 기록', d: '산출물 버전 관리, 전자결재, 작업 기록, 데이터 내보내기를 제공합니다.' },
];

const steps = [
  { ic: Target, n: 'STEP 1', t: '계획 수립', d: '사업 범위를 단계와 요구사항으로 정의하고 WBS로 업무를 분해한 뒤 기준선을 확정합니다.', out: ['WBS', '기준선', '요구사항 목록'] },
  { ic: Play, n: 'STEP 2', t: '실행과 통제', d: '간트 차트, 칸반, 달력으로 진척을 추적하며 이슈, 리스크, 시험 결과와 담당자별 업무량을 관리합니다.', out: ['주간 진척', '이슈 대장', '시험 결과'] },
  { ic: BarChart3, n: 'STEP 3', t: '성과 측정과 종료', d: 'SPI와 CPI로 성과를 측정하고, 산출물 결재와 주간보고 내보내기로 종료 보고 자료를 준비합니다.', out: ['성과지표', '결재 산출물', '종료 보고'] },
];

const roles = [
  { ic: Compass, t: 'PM', d: '성과지표와 리스크 검토, 인력 배치, 산출물 승인' },
  { ic: Users, t: 'PL', d: '팀 업무량, 시험 진행, 요구사항과 업무 간 연결 상태 점검' },
  { ic: ClipboardCheck, t: '실무자', d: '담당 업무, 이슈, 할 일 처리와 목록 직접 수정, 전체 검색' },
  { ic: BarChart3, t: '경영진', d: '사업별 현황과 주간 추이 요약 보고서, 엑셀 내보내기' },
];

const ops = [
  { ic: Lock, t: '조직별 데이터 분리', d: '조직 단위로 데이터를 분리하고 역할 기반 권한(RBAC)을 적용합니다.' },
  { ic: History, t: '작업 기록', d: '등록, 변경, 승인, 삭제 이력을 시각과 사용자 정보와 함께 기록합니다.' },
  { ic: Server, t: '스키마 자동 반영', d: '배포 시 데이터베이스 구조를 자동으로 갱신합니다.' },
  { ic: Smartphone, t: '모바일 지원', d: '반응형 화면으로 모바일 브라우저에서도 동일한 기능을 제공합니다.' },
];

const faqs = [
  { q: '도입 가능한 조직 규모', a: '조직별 데이터 분리 구조로 단일 팀부터 여러 조직과 사업을 동시에 운영하는 기업까지 적용됩니다. 조직마다 역할 기반 권한으로 접근 범위를 구분합니다.' },
  { q: '일반 이슈 관리 도구와의 차이', a: '이슈와 칸반 외에 요구사항 추적, 공수 기반 획득가치 관리, 산출물 전자결재, 조달과 인프라 관리 등 SI와 공공 사업 수행 관리 항목을 기본 기능으로 포함합니다.' },
  { q: '성과지표와 일정표 설정', a: '업무에 공수를 입력하면 PV, EV, AC와 SPI, CPI가 자동 계산됩니다. 선후행 관계와 기준선은 일정표에서 바로 지정합니다.' },
  { q: '제안 업무와 수행 관리의 연계', a: '동일 계정으로 제안요청서 분석, 제안 전략, 제안서 작성, 제안 품질 검토를 사용하고, 수주 후 같은 조직 데이터로 사업 수행 관리를 시작합니다.' },
  { q: '가입 전 데모 이용', a: '데모 보기를 선택하면 예시 데이터가 등록된 데모 조직을 읽기 전용으로 조회합니다. 저장과 변경은 제한됩니다.' },
  { q: '운영사', a: '주식회사 고원(GOWON)이 운영합니다. 회사 정보는 gowon.co.kr에 있습니다.' },
];

export default function LpClient() {
  useEffect(() => {
    const root = document.querySelector('.lp');
    root?.classList.add('anim');
    const vh = window.innerHeight || 800;
    const inView = (el: Element) => { const r = el.getBoundingClientRect(); return r.top < vh * 0.92 && r.bottom > 0; };
    const rio = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('rvl'); rio.unobserve(e.target); } }),
      { threshold: 0.16 }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => { if (inView(el)) el.classList.add('rvl'); else rio.observe(el); });
    const failsafe = window.setTimeout(() => {
      document.querySelectorAll('[data-reveal]:not(.rvl)').forEach((el) => { if (el.getBoundingClientRect().top < vh) el.classList.add('rvl'); });
    }, 2600);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cio = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        const target = parseFloat(el.dataset.count || '0');
        const dec = parseInt(el.dataset.dec || '0', 10);
        const suffix = el.dataset.suffix || '';
        cio.unobserve(el);
        if (reduce) { el.textContent = target.toFixed(dec) + suffix; return; }
        const dur = 1500; const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(dec) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
      { threshold: 0.6 }
    );
    document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));
    return () => { rio.disconnect(); cio.disconnect(); window.clearTimeout(failsafe); };
  }, []);

  return (
    <div className="lp site">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <a href="#main-content" className="skip-link">본문으로 건너뛰기</a>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <div className="hero-shell">
          <section className="lp-hero" aria-labelledby="hero-t">
            <div className="wrap">
              <p className="eyebrow" data-reveal>GOWON PROJECT HUB</p>
              <h1 id="hero-t" data-reveal style={{ transitionDelay: '.05s' }}>
                SI 및 공공 사업<br />제안과 수행 관리 플랫폼
              </h1>
              <p className="lead" data-reveal style={{ transitionDelay: '.1s' }}>
                제안요청서 분석부터 제안서 작성, 사업 수행 관리, 고객 성과 관리까지 수주 전후 업무를 동일한 조직 데이터로 처리합니다.
              </p>
              <div className="lp-cta" data-reveal style={{ transitionDelay: '.15s' }}>
                <DemoButton variant="white" />
                <Link href="/login?manual=1" className="sbtn sbtn-line">로그인</Link>
              </div>
              <ul className="chips" data-reveal style={{ transitionDelay: '.2s' }}>
                <li>WBS</li><li>획득가치 관리(EVM)</li><li>요구사항 추적(RTM)</li><li>산출물 결재</li>
              </ul>
            </div>
          </section>
        </div>
        <div className="lp-shot" data-reveal>
          <DashMock uid="lpAreaHero" />
          <p className="shot-note">화면의 수치는 예시입니다.</p>
        </div>

        <section id="suite">
          <div className="wrap">
            <div className="center" data-reveal>
              <p className="eyebrow">MODULES</p>
              <h2>주요 기능</h2>
              <p className="lead">수주 전 제안 업무와 수주 후 수행 업무로 구성됩니다.</p>
            </div>
            <ul className="six">
              {MODULES.map(({ ic: Ic, stage, t, href, d }, i) => (
                <li key={t} data-reveal style={{ transitionDelay: `${(i % 3) * 0.06}s` }}>
                  <Link className="fn" href={href}>
                    <span className="top"><span className="n">{String(i + 1).padStart(2, '0')}</span><span className={`st${stage === '수주 후' ? ' after' : ''}`}>{stage}</span></span>
                    <span className="ic"><Ic size={24} strokeWidth={1.8} /></span>
                    <h3>{t}</h3>
                    <p>{d}</p>
                    <span className="go">열기 <ArrowRight size={14} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="alt" id="why">
          <div className="wrap">
            <div className="center" data-reveal>
              <p className="eyebrow">REPORTING AND AUDIT</p>
              <h2>현황 보고와 감리 대응</h2>
              <p className="lead">엑셀, 이슈 관리 도구, 일정 도구, 결재 시스템에 나뉘어 있던 관리 자료를 하나의 데이터로 연결합니다.</p>
            </div>
            <div className="grid3">
              {mgmt.map(({ ic: Ic, t, d }, i) => (
                <div className="card" key={t} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="ci"><Ic size={24} /></div><h3>{t}</h3><p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features">
          <div className="wrap">
            <div className="center" data-reveal>
              <p className="eyebrow">PROJECT DELIVERY</p>
              <h2>사업 수행 관리</h2>
              <p className="lead">SI와 공공 사업 수행에 필요한 관리 항목을 기본 기능으로 제공합니다.</p>
            </div>
            <div className="grid3">
              {caps.map(({ ic: Ic, t, d }, i) => (
                <div className="card" key={t} data-reveal style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
                  <div className="ci"><Ic size={24} /></div><h3>{t}</h3><p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="alt">
          <div className="wrap">
            <div className="split">
              <div className="visual" data-reveal><GanttMock /></div>
              <div className="txt" data-reveal style={{ transitionDelay: '.08s' }}>
                <p className="eyebrow">SCHEDULE</p>
                <h2>일정 관리</h2>
                <p className="lead">기준선과 실적을 같은 간트 차트에 겹쳐 표시합니다.</p>
                <ul className="ticks">
                  <li><span className="ck"><Check size={13} strokeWidth={3} /></span><span>기간 변경 시 <b>선후행 일정 재계산</b></span></li>
                  <li><span className="ck"><Check size={13} strokeWidth={3} /></span><span><b>기준선 대비 실적 편차</b> 표시</span></li>
                  <li><span className="ck"><Check size={13} strokeWidth={3} /></span><span><b>마일스톤과 임계 경로</b> 구분</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="flow">
          <div className="wrap">
            <div className="center" data-reveal>
              <p className="eyebrow">PROCESS</p>
              <h2>수행 관리 절차</h2>
              <p className="lead">계획 수립, 실행과 통제, 성과 측정과 종료 단계별 관리 항목과 산출물입니다.</p>
            </div>
            <div className="steps">
              {steps.map(({ ic: Ic, n, t, d, out }, i) => (
                <div className="step" key={t} data-reveal style={{ transitionDelay: `${i * 0.1}s` }}>
                  <div className="sh"><span className="si"><Ic size={20} /></span><div><div className="sn">{n}</div><h3>{t}</h3></div></div>
                  <p>{d}</p>
                  <div className="out">{out.map((o) => <span key={o}>{o}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="alt">
          <div className="wrap">
            <div className="center" data-reveal>
              <p className="eyebrow">ROLES AND SECURITY</p>
              <h2>역할별 화면과 보안</h2>
              <p className="lead">역할 기반 권한으로 화면과 데이터 접근 범위를 구분합니다.</p>
            </div>
            <div className="roles">
              {roles.map(({ ic: Ic, t, d }, i) => (
                <div className="role" key={t} data-reveal style={{ transitionDelay: `${i * 0.06}s` }}>
                  <span className="ri"><Ic size={20} /></span><h4>{t}</h4><p>{d}</p>
                </div>
              ))}
            </div>
            <div className="roles" style={{ marginTop: 16 }}>
              {ops.map(({ ic: Ic, t, d }, i) => (
                <div className="role op" key={t} data-reveal style={{ transitionDelay: `${i * 0.06}s` }}>
                  <span className="ri"><Ic size={20} /></span><h4>{t}</h4><p>{d}</p>
                </div>
              ))}
            </div>
            <p className="lp-note">위 내용은 제품 기능과 설계 기준의 설명이며 특정 고객사의 운영 실적이 아닙니다.</p>
          </div>
        </section>

        <section id="faq">
          <div className="wrap">
            <div className="center" data-reveal>
              <p className="eyebrow">FAQ</p>
              <h2>자주 묻는 질문</h2>
            </div>
            <div className="faq" data-reveal>
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <div className="ans">{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="final">
          <div className="box" data-reveal>
            <h2>데모 환경</h2>
            <p>예시 데이터가 등록된 데모 조직을 가입 없이 읽기 전용으로 제공합니다.</p>
            <div className="lp-cta">
              <DemoButton variant="white" />
              <Link href="/login?manual=1" className="sbtn sbtn-line">로그인</Link>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
