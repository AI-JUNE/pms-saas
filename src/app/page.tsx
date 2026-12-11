import type { Metadata } from 'next';
import LpClient from './lp/LpClient';

export const metadata: Metadata = {
  title: 'GOWON 프로젝트 허브 — SI 및 공공 사업 제안과 수행 관리 플랫폼',
  description:
    '제안요청서 분석, 제안 전략, 제안서 작성, 제안 품질 검토, 사업 수행 관리, 고객 성과 관리. WBS, 획득가치 관리(EVM), 요구사항 추적(RTM), 산출물 결재를 지원합니다.',
};

export default function Home() {
  return <LpClient />;
}
