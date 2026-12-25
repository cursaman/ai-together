import { daangnUrl, tuition, lessonFormats, lessonSchedule } from "@/lib/lesson-info";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoShell } from "../info-shell";
import { CopyAccountButton } from "./copy-account-button";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "2027년 수강료 안내 | AI Together",
  description: "2027년 실습 교육의 수강료와 입금 방법을 안내합니다.",
  robots: { index: false, follow: false },
};

const accountNumber = "3333-15-8149877";

export default function PaymentPage() {
  return (
    <InfoShell>
      <main className={styles.main} id="main-content">
        <section className={styles.card} aria-labelledby="payment-title">
          <p className={styles.kicker}>2027년 수강료 안내</p>
          <h1 id="payment-title">홈페이지 실습 교육<br />수강료 안내</h1>
          <p className={styles.intro}>{lessonSchedule}에 초급·중급 실습 수업을 진행합니다. {lessonFormats} 지난 모임은 해당 회차에 표시된 참가비를 확인하세요.</p>

          <dl className={styles.summary}>
            <div><dt>참여 방식</dt><dd>당근 모임에서 회차별 신청</dd></div>
            <div><dt>진행 시간</dt><dd>1회 2시간</dd></div>
            <div><dt>준비물</dt><dd>개인 노트북 필수 · 충전기</dd></div>
            <div className={styles.fee}><dt>수강료</dt><dd>1인·1회 {tuition}</dd></div>
          </dl>

          <section className={styles.payment} aria-labelledby="bank-title">
            <div>
              <p>PAYMENT INFORMATION</p>
              <h2 id="bank-title">수강료 입금 안내</h2>
            </div>
            <div className={styles.bank}>
              <div><span>카카오뱅크 · 예금주 이종춘</span><strong>{accountNumber}</strong></div>
              <CopyAccountButton accountNumber={accountNumber} />
            </div>
            <ol>
              <li>당근 모임에서 원하는 과정과 일정을 확인하고 신청한 뒤 입금해 주세요.</li><li>입금자명은 신청자 이름과 같게 입력해주세요.</li>
              <li>입금 확인 후 참가 확정 안내를 보내드립니다.</li>
              <li>일정 변경·결석·취소 또는 환불 문의는 신청한 당근 모임에 수업 날짜와 과정을 알려 주세요. 환불 가능 여부와 기준은 입금 전에 확인해 주세요.</li>
            </ol>
          </section>

          <div className={styles.actions}>
            <a href={daangnUrl} target="_blank" rel="noopener noreferrer">당근에서 신청·변경 문의 ↗</a>
            <Link href="/#lesson-guide">교육 일정 확인하기</Link>
            <Link href="/contact">결제 관련 문의하기</Link>
          </div>
        </section>
      </main>
    </InfoShell>
  );
}
