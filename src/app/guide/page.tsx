import { daangnUrl, lessonFormats, lessonSchedule, tuition } from "@/lib/lesson-info";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoShell } from "../info-shell";
import SubpageHero from "../subpage-hero";
import styles from "../info-page.module.css";

export const metadata: Metadata = { title: "처음 오셨나요? | AI Together", description: "홈페이지 기초 제작과 관리자·업무 시스템 구축 과정의 준비물과 신청 방법을 안내합니다." };

const guides = [
  { icon: "🌱", title: "초급 · 처음 만드는 홈페이지", text: "업종과 소개 문구, 사용할 사진을 준비하세요. AI로 화면을 구성하고, 휴대폰에서도 살펴본 뒤 사이트를 공개하는 과정을 배웁니다." },
  { icon: "🛠️", title: "중급 · 기존 사이트에 기능 추가", text: "홈페이지 주소와 필요한 기능을 알려주세요. 예를 들어 예약 신청을 받고, 관리자만 내용을 확인해 처리 상태를 변경하는 흐름을 설계합니다." },
  { icon: "💻", title: "실습 자료 준비", text: "개인 노트북과 충전기는 필수입니다. 실습에는 가상 고객 자료를 사용하고 계정 비밀번호는 본인이 직접 입력하세요." },
  { icon: "💬", title: "수업 범위 정하기", text: "한 회차는 2시간입니다. 작업 난이도와 숙련도에 따라 여러 회차가 필요할 수 있습니다. 유료 도구와 도메인 비용은 사용 전에 확인합니다." },
];

export default function GuidePage() {
  return <InfoShell><main className={styles.main} id="main-content"><SubpageHero eyebrow="FIRST VISIT" title={<>첫 수업을<br />준비해 볼까요?</>} description={lessonFormats} image="/images/workshop-refresh/guide.jpg" imageAlt="노트북을 보며 첫 홈페이지 수정을 함께 실습하는 강사와 참여자" /><section className={styles.section} aria-labelledby="guide-features"><p className={styles.sectionKicker}>WELCOME</p><h2 id="guide-features">과정별 준비 안내</h2><div className={styles.grid}>{guides.map((guide) => <article className={styles.card} key={guide.title}><span aria-hidden="true">{guide.icon}</span><h3>{guide.title}</h3><p>{guide.text}</p></article>)}</div></section><section className={styles.section} aria-labelledby="join-steps"><p className={styles.sectionKicker}>HOW TO JOIN</p><h2 id="join-steps">참여 방법</h2><ol className={styles.steps}><li><strong>01 · 과정 고르기</strong><p>초급과 중급 중 필요한 과정을 고르세요. {lessonSchedule}에 진행합니다. <Link href="/#lesson-guide">시간표 보기 →</Link></p></li><li><strong>02 · 신청하기</strong><p>당근에서 예약 가능 시간을 확인하고 초급 또는 중급 수업을 신청합니다.</p></li><li><strong>03 · 함께 만들기</strong><p>개인 노트북과 실습 자료를 챙겨 BTM 빌딩 8층으로 오세요.</p></li></ol></section><section className={styles.notice}><h2>무엇을 준비하면 되나요?</h2><p>수강료는 1회 2시간에 {tuition}입니다. 개인 노트북은 필수입니다. 충전기와 이메일 계정도 준비해주세요. 강의실 와이파이와 주차장 이용 방법은 장소 안내에서 확인할 수 있습니다.</p><div className={styles.actions}><a className={styles.primary} href={daangnUrl} target="_blank" rel="noreferrer">당근에서 신청하기 ↗</a><Link className={styles.secondary} href="/contact">장소·문의 확인하기</Link></div></section></main></InfoShell>;
}
