import Curriculum from "./curriculum";
import { daangnUrl, lessonFormats, lessonSchedule, tuition } from "@/lib/lesson-info";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoShell } from "../info-shell";
import SubpageHero from "../subpage-hero";
import styles from "../info-page.module.css";

export const metadata: Metadata = { title: "교육과정과 수강 안내 | AI Together", description: "홈페이지 제작, 도메인 연결, SEO·GEO와 구글·네이버 검색 등록, API 연동과 관리자·업무 시스템 구축 과정의 준비물과 신청 방법을 안내합니다." };


export default function GuidePage() {
  return <InfoShell><main className={styles.main} id="main-content"><SubpageHero eyebrow="FIRST VISIT" title={<>어떤 순서로<br />배우나요?</>} description={lessonFormats} image="/images/studio/guide.webp" imageAlt="단계별 홈페이지 실습을 표현한 계단과 체크리스트 일러스트" />
      <div className={styles.actions}>
        <a className={styles.secondary} href="#basic">초급 과정 ↓</a>
        <Link className={styles.secondary} href="/#domains">도메인 등록 사이트 →</Link>
        <a className={styles.secondary} href="#advanced">중급 과정 ↓</a>
        <Link className={styles.primary} href="/setup">수업 준비하기 →</Link>
      </div>
      <Curriculum />
      <section className={styles.section} aria-labelledby="join-steps"><p className={styles.sectionKicker}>HOW TO JOIN</p><h2 id="join-steps">참여 방법</h2><ol className={styles.steps}><li><strong>01 · 과정 고르기</strong><p>초급과 중급 중 필요한 과정을 고르세요. {lessonSchedule}에 진행합니다. <Link href="/#lesson-guide">시간표 보기 →</Link></p></li><li><strong>02 · 신청하기</strong><p>당근에서 예약 가능 시간을 확인하고 초급 또는 중급 수업을 신청합니다.</p></li><li><strong>03 · 함께 만들기</strong><p>개인 노트북과 실습 자료를 챙겨 BTM 빌딩 8층으로 오세요.</p></li></ol></section><section className={styles.notice}><h2>수업 전에 확인하세요</h2><p>수강료는 1회 2시간에 {tuition}입니다. 개인 노트북은 필수입니다. 충전기와 이메일 계정도 준비해주세요. 강의실 와이파이와 주차장 이용 방법은 장소 안내에서 확인할 수 있습니다.</p><div className={styles.actions}><a className={styles.primary} href={daangnUrl} target="_blank" rel="noreferrer">당근에서 신청하기 ↗</a><Link className={styles.secondary} href="/setup">준비물 체크리스트</Link><Link className={styles.secondary} href="/contact">장소·문의 확인하기</Link></div></section></main></InfoShell>;
}
