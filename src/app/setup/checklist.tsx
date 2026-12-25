"use client";

import { useEffect, useState } from "react";
import styles from "./setup.module.css";

const items = [
  "개인 노트북과 충전기 챙기기",
  "본인 인증을 할 수 있는 휴대전화 준비하기",
  "수업에 쓸 Google 계정으로 이메일 확인하기",
  "Chrome에서 수업용 계정 확인하기",
  "만들고 싶은 홈페이지나 기능을 한 문장으로 적기",
];
const storageKey = "ai-together:setup:v1";

export default function Checklist() {
  const [done, setDone] = useState<number[]>([]);
  const [canSave, setCanSave] = useState(true);

  useEffect(() => {
    function restore() {
      try {
        const stored = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
        setDone(items.map((_, i) => i).filter(i => Array.isArray(stored) && stored.includes(i)));
      } catch {
        setCanSave(false);
      }
    }
    restore();
  }, []);

  function update(next: number[]) {
    setDone(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      setCanSave(false);
    }
  }

  return <section className={styles.checks} aria-labelledby="check-title">
    <div className={styles.row}>
      <h2 id="check-title">준비물 체크리스트</h2>
      <strong aria-live="polite">{done.length} / {items.length} 완료</strong>
    </div>
    <progress aria-label="준비 진행률" value={done.length} max={items.length} />
    {items.map((item, i) => <label key={item}>
      <input type="checkbox" checked={done.includes(i)}
        onChange={e => update(e.target.checked ? [...done, i] : done.filter(n => n !== i))} />
      {item}
    </label>)}
    <div className={styles.row}>
      <small>{canSave ? "체크한 항목은 이 브라우저에만 저장됩니다." : "이 브라우저에서는 체크 상태를 저장할 수 없습니다."}</small>
      <button type="button" disabled={!done.length} onClick={() => update([])}>초기화</button>
    </div>
  </section>;
}
