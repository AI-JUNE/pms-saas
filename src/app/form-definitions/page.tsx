'use client';
import { useEffect, useState } from 'react';
import { ResourceView } from '@/components/ResourceView';
import { parseFieldDefs, FIELD_TYPE_LABEL } from '@/lib/formRender';

type DocStat = { total: number; approved: number; review: number; draft: number; rejected: number };

// 양식 항목(fields): 옛 줄바꿈 텍스트와 빌더가 저장하는 JSON 정의(타입·필수·선택지) 둘 다 읽는다(lib/formRender)
const parseItems = (v: any): string[] => parseFieldDefs(v).defs.map((d) => `${d.label}${d.required ? ' *' : ''}${d.type !== 'text' ? ` (${FIELD_TYPE_LABEL[d.type]})` : ''}`);

const nfmt = (n: number) => n.toLocaleString('ko-KR');

export default function Page() {
  // 대상 산출물 유형(targetType) ↔ 산출물(documents.type) 매칭 집계 — 페이지-로컬 보조 fetch(읽기 전용)
  const [docs, setDocs] = useState<Record<string, DocStat>>({});
  useEffect(() => {
    const p = Number(localStorage.getItem('pms.project')) || null;
    if (!p) return;
    fetch(`/api/documents?projectId=${p}`)
      .then((r) => (r.ok ? r.json() : []))
      .then((ds: any[]) => {
        if (!Array.isArray(ds)) return;
        const m: Record<string, DocStat> = {};
        for (const d of ds) {
          const k = String(d?.type || '').trim();
          if (!k) continue;
          const s = (m[k] ||= { total: 0, approved: 0, review: 0, draft: 0, rejected: 0 });
          s.total++;
          const st = String(d?.status || 'draft');
          if (st === 'approved') s.approved++;
          else if (st === 'review') s.review++;
          else if (st === 'rejected') s.rejected++;
          else s.draft++;
        }
        setDocs(m);
      })
      .catch(() => {});
  }, []);

  return <ResourceView title="산출물 양식" subtitle="프로젝트 산출물의 커스텀 양식(템플릿)을 정의합니다. 항목 구성을 등록해 표준화하세요." endpoint="/api/form-definitions" entity="formDefinitions" projectScoped statusKey="targetType"
    emptyText="등록된 산출물 양식이 없습니다. “새로 만들기”로 산출물 템플릿의 항목 구성을 정의해 표준화하세요."
    columns={[
      {key:'code',label:'코드'},
      {key:'name',label:'양식명',strong:true},
      {key:'targetType',label:'대상 산출물'},
      // 항목 구성: 건수 + 앞 3개 미리보기(전체는 hover 툴팁). '사용' 상태인데 항목이 없으면 경고 — 표준화의 핵심 결함
      {key:'fields',label:'항목',render:(v,row)=>{
        const items = parseItems(v);
        const active = String(row?.status ?? '') === 'active';
        if (!items.length) {
          return active
            ? <span title="'사용' 상태인데 양식 항목이 정의되어 있지 않습니다 — 항목을 입력해야 표준 양식으로 쓸 수 있어요" style={{color:'#c0414f',fontWeight:700,fontSize:11.5}}>⚠ 항목 미정의</span>
            : <span className="muted" style={{fontSize:11.5}} title="양식 항목(줄바꿈으로 구분)을 입력하면 여기에 표시됩니다">미정의</span>;
        }
        const preview = items.slice(0, 3).join(', ');
        const tip = `항목 ${nfmt(items.length)}개\n${items.map((s, i) => `${i + 1}. ${s}`).join('\n')}`;
        return <span title={tip} style={{display:'inline-flex',alignItems:'center',gap:6,maxWidth:280}}>
          <b style={{fontSize:11.5,color:'var(--brand)',background:'rgba(12,102,228,.08)',borderRadius:99,padding:'1px 7px',whiteSpace:'nowrap'}}>{nfmt(items.length)}개</b>
          <span className="muted" style={{fontSize:11.5,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{preview}{items.length > 3 ? ` 외 ${nfmt(items.length - 3)}` : ''}</span>
        </span>;
      }},
      // 적용 산출물: 이 양식의 대상 유형과 같은 유형(documents.type)의 산출물 건수 — 양식이 실제로 쓰이는지 확인
      {key:'docCount',label:'적용 산출물',render:(_v,row)=>{
        const k = String(row?.targetType || '').trim();
        const s = k ? docs[k] : undefined;
        if (!k) return <span className="muted" style={{fontSize:11.5}} title="대상 산출물 유형을 지정하면 해당 유형의 산출물 건수를 집계합니다">—</span>;
        if (!s || !s.total) return <span className="muted" style={{fontSize:11.5}} title={`'${k}' 유형의 산출물이 아직 없습니다 — 양식이 사용되지 않고 있어요`}>미사용</span>;
        return <span title={`'${k}' 산출물 총 ${nfmt(s.total)}건, 승인 ${nfmt(s.approved)}건, 결재요청 ${nfmt(s.review)}건, 작성중 ${nfmt(s.draft)}건${s.rejected ? `, 반려 ${nfmt(s.rejected)}건` : ''}`} style={{fontSize:12}}>
          <b>{nfmt(s.approved)}</b><span className="muted">/{nfmt(s.total)}건 승인</span>
          {s.rejected > 0 && <span title={`반려 ${nfmt(s.rejected)}건`} style={{marginLeft:6,color:'#c0414f',fontWeight:700,fontSize:11.5}}>⚠{nfmt(s.rejected)}</span>}
        </span>;
      }},
      {key:'status',label:'상태',badge:true},
    ]}
    fields={[
      {key:'name',label:'양식명',required:true,placeholder:'예: 단위테스트 결과서 양식'},
      {key:'targetType',label:'대상 산출물 유형',type:'combo',half:true,options:['요구사항정의서','설계서','테스트결과서','회의록','점검표','매뉴얼','기타']},
      {key:'status',label:'상태',type:'select',half:true,options:[{value:'draft',label:'작성중'},{value:'active',label:'사용'},{value:'archived',label:'보관'}]},
      {key:'fields',label:'양식 항목(줄바꿈으로 구분 — 타입, 필수, 선택지는 상세의 「양식 빌더」에서)',type:'textarea',placeholder:'항목1\n항목2\n항목3',hint:'저장 후 상세 패널의 양식 빌더로 항목 타입(텍스트, 숫자, 날짜, 선택, 여러 줄, 체크)과 필수 여부를 지정할 수 있습니다. 빌더가 저장하면 JSON 정의로 바뀝니다.'},
      {key:'note',label:'설명, 작성지침',type:'textarea'},
    ]} />;
}
