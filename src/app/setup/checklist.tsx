"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { venue, lessonSchedule, tuition } from "@/lib/lesson-info";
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

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener("tool-change", refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener("tool-change", refresh);
  };
}

export function ToolCheck({ name }: { name: string }) {
  const key = "ai-together:tool:" + name;
  const [fallback, setFallback] = useState<boolean>();
  const saved = useSyncExternalStore(subscribe, () => {
    try { return localStorage.getItem(key) === "1"; } catch { return false; }
  }, () => false);
  return <label className={styles.toolCheck}>
    <input type="checkbox" aria-label={name + " 준비 완료"} checked={fallback ?? saved} onChange={e => {
      const value = e.target.checked;
      try {
        localStorage.setItem(key, value ? "1" : "0");
        setFallback(undefined);
        window.dispatchEvent(new Event("tool-change"));
      } catch { setFallback(value); }
    }} />준비 완료 {fallback !== undefined && "(저장 불가)"}
  </label>;
}

const message = [
  "AI Together 수업 준비 안내", lessonSchedule + " · 1회 2시간 " + tuition,
  venue.name + " · " + venue.address, venue.transit,
  "개인 노트북과 충전기, 인증용 휴대전화, 이메일 계정을 준비하세요.",
  "초급은 가게 소개와 사진을, 중급은 만들 기능과 예시 자료를 준비하세요.",
  "상세 안내 https://ai-together-mu.vercel.app/setup",
].join("\n");

export function PrepareActions() {
  const [state, setState] = useState("");
  return <div className={styles.printActions}>
    <button type="button" onClick={() => window.print()}>준비물 인쇄 · PDF 저장</button>
    <button type="button" onClick={async () => {
      try { await navigator.clipboard.writeText(message); setState("복사 완료"); }
      catch { setState("아래 안내문을 선택해 직접 복사하세요."); }
    }}>준비 안내문 복사</button>
    <span role="status">{state}</span>
    {state && state !== "복사 완료" && <textarea aria-label="수업 준비 안내문" readOnly rows={8} value={message} onFocus={e => e.target.select()} />}
  </div>;
}
