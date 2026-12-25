"use client";

import { useState } from "react";
import styles from "./page.module.css";

export function CopyAccountButton({ accountNumber }: { accountNumber: string }) {
  const [copied, setCopied] = useState(false);

  const [manual, setManual] = useState(false);
  async function copyAccount() {
    try {
      await navigator.clipboard.writeText(accountNumber.replaceAll("-", ""));
      setManual(false);
    } catch {
      setManual(true);
      setCopied(false);
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div aria-live="polite">
    <button className={styles.copyButton} type="button" onClick={copyAccount}>
      {copied ? "복사 완료" : "계좌번호 복사"}
    </button>
    {manual && <label className={styles.manual}>자동 복사가 차단됐습니다. 아래 번호를 선택해 직접 복사해 주세요.
      <input readOnly value={accountNumber.replaceAll("-", "")} onFocus={e => e.target.select()} onClick={e => e.currentTarget.select()} />
    </label>}
    </div>
  );
}
