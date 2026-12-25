"use client";

import { useState } from "react";
import styles from "./api-lab.module.css";

const cases = [
  ["wed", "수요일 · 자리 있음"],
  ["sat", "토요일 · 마감"],
  ["invalid", "잘못된 요일 · 오류"],
];

type Result = { path: string; status: number; body: string; display: string };

export default function ApiLab() {
  const [result, setResult] = useState<Result>();
  const [loading, setLoading] = useState(false);

  async function lookup(day: string) {
    const path = "/api/practice/slots?day=" + day;
    setLoading(true);
    try {
      const response = await fetch(path, { signal: AbortSignal.timeout(10000) });
      const data = await response.json();
      const display = !response.ok ? data.message :
        data.slots.length ? "예약 가능 시간 · " + data.slots.join(" / ") : "예약이 마감됐습니다. 다른 요일을 선택해 주세요.";
      setResult({ path, status: response.status, body: JSON.stringify(data, null, 2), display });
    } catch {
      setResult({ path, status: 0, body: "", display: "응답을 읽지 못했습니다. 연결을 확인한 뒤 요일 버튼을 다시 눌러 주세요." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="api-lab" className={styles.lab} aria-labelledby="lab-title">
      <strong>중급 · API 연결 실습</strong>
      <h3 id="lab-title">공방 예약 시간을 조회해 보세요</h3>
      <p>API는 사이트가 다른 서비스에 정보를 요청하고 결과를 받는 통로입니다. 아래 버튼으로 연습용 서버에 요일을 보내 보세요. 가상 공방의 예시이며 실제 수업 일정이나 예약과는 무관합니다.</p>
      <div className={styles.buttons}>
        {cases.map(([day, title]) => (
          <button key={day} type="button" disabled={loading} onClick={() => lookup(day)}>{title}</button>
        ))}
      </div>
      <div role="status" className={styles.result}>
        {loading ? "조회 중입니다…" : result?.display ?? "수요일을 눌러 첫 요청을 보내세요."}
      </div>
      {result && !loading && <>
        <p>요청 주소</p>
        <code>GET {result.path}</code>
        <p>서버 응답 {result.status ? "· HTTP " + result.status : "없음"}</p>
        {result.body && <pre>{result.body}</pre>}
      </>}
      <details>
        <summary>응답 읽는 법과 오류 점검표</summary>
        <ul>
          <li>수요일은 요청이 성공해 200이 표시됩니다. 응답의 slots 목록에서 시간을 꺼내 화면에 표시합니다.</li>
          <li>토요일도 200이지만 목록이 비어 있습니다. 이 예제에서는 빈 목록을 예약 마감으로 표시합니다.</li>
          <li>잘못된 요일은 400입니다. 요청 주소의 day 값을 확인하고 수요일이나 토요일로 다시 시도하세요.</li>
          <li>외부 서비스 연결 시에는 문서에서 인증 방식과 호출 한도를 확인하세요. 비밀 키는 서버 환경 변수에 두고 예문이나 화면에 붙여 넣지 마세요.</li>
        </ul>
      </details>
      <details>
        <summary>내 사이트에 적용하는 AI 요청 예문</summary>
        <blockquote>공방 예약 페이지를 만들어 줘. 요일을 선택하면 /api/practice/slots에 day 값으로 wed 또는 sat를 보내고 응답의 slots를 시간 버튼으로 표시해 줘. 조회 중에는 중복 요청을 막고, 마감과 조회 실패를 구분해 줘. 실제 예약은 받지 마.</blockquote>
        <p>위 주소는 AI Together의 실습용입니다. 본인 프로젝트에서는 같은 형식의 연습용 API를 먼저 만들거나 사용 중인 서비스 주소와 응답 항목으로 바꿔 주세요.</p>
        <blockquote>공공데이터를 활용해 주변 시설을 찾는 사이트를 만들어 줘. 지역을 고르면 시설명과 주소를 목록으로 보여 주고, 항목을 누르면 지도에서 위치를 확인할 수 있게 해 줘. 우선 가상 자료로 화면을 만들고 실제 연결에 필요한 문서와 설정을 알려 줘.</blockquote>
      </details>
    </section>
  );
}
