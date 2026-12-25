import StudioIcon from "../studio-icon";
import Image from "next/image";
import { instructor, daangnUrl, lessonFormats, lessonSchedule, tuition, venue, mapUrl } from "@/lib/lesson-info";
import Link from "next/link";
import type { Metadata } from "next";
import { InfoShell } from "../info-shell";
import SubpageHero from "../subpage-hero";
import styles from "../info-page.module.css";

export const metadata: Metadata = { title: "문의·장소 안내 | AI Together", description: "BTM 빌딩 8층에서 진행하는 AI 교육의 위치, 교통편과 주차 방법을 안내합니다." };


export default function ContactPage() {
  return <InfoShell><main className={styles.main} id="main-content"><SubpageHero eyebrow="CONTACT & LOCATION" title={<>궁금한 점은 편하게<br />물어보세요.</>} description="2027년 매주 수요일과 토요일에 초급·중급 실습 수업을 진행합니다. 홈페이지를 처음 만드는지, 기존 사이트에 어떤 기능을 추가하고 싶은지 당근 모임에 알려주세요." image="/images/studio/contact.webp" imageAlt="지도 위의 위치 표시와 주황색 전화기 일러스트" /><section className={styles.section} aria-labelledby="contact-title"><p className={styles.sectionKicker}>INFORMATION</p><h2 id="contact-title">문의와 장소 안내</h2><div className={styles.contactGrid}><article className={styles.card}><span aria-hidden="true"><StudioIcon name="chat" /></span><h3>수강 신청과 교육 문의</h3>
          <p>당근 모임에 원하는 날짜와 과정, 시간을 알려주세요. 수업 내용은 {instructor.name} 강사에게 전화로 문의하실 수 있습니다.</p>
          <div className={styles.actions}>
            <a className={styles.secondary} href={instructor.tel}>{instructor.phone}</a>
            <Link className={styles.secondary} href="/#instructor">강사 소개 →</Link>
          </div><div className={styles.actions}><a className={styles.primary} href={daangnUrl} target="_blank" rel="noreferrer">당근에서 신청하기 ↗</a></div>
          <figure className="venue-photo">
            <Image src="/images/btm-projector.webp" alt="노트북 화면을 벽에 비추는 빔프로젝터" width={1200} height={900} sizes="(max-width: 760px) 90vw, 480px" />
            <figcaption>BTM 빌딩 8층 실습 공간</figcaption>
          </figure>
        </article><article className={styles.card}><span aria-hidden="true"><StudioIcon name="pin" /></span><h3>{venue.name}</h3>
          <address>{venue.address}<br />{venue.landmark}</address>
          <ul>
            <li>{venue.transit}</li>
            <li>{venue.parking} · <a href="#parking">차량 제한 보기 ↓</a></li>
            <li>와이파이 · <a href="#wifi">접속 정보 사진 보기 ↓</a></li>
            <li>{lessonFormats}</li>
            <li>{lessonSchedule} · 1회 2시간 · {tuition}</li>
            <li>개인 노트북 필수 · 충전기 지참</li>
          </ul>
          <div className={styles.actions}>
            <Link className={styles.secondary} href="/#lesson-guide">시간표 보기 →</Link><a className={styles.primary} href={venue.website} target="_blank" rel="noreferrer">건물 안내 홈페이지 ↗</a>
            <a className={styles.secondary} href={mapUrl} target="_blank" rel="noreferrer">카카오맵 보기 ↗</a>
          </div>
        </article></div></section>
      <section className={styles.wifi} id="wifi" aria-labelledby="wifi-title">
        <div>
          <p className={styles.sectionKicker}>BTM 8F · WI-FI</p>
          <h2 id="wifi-title">강의실 와이파이</h2>
          <p>와이파이 목록에서 <strong>UBK 5G</strong>를 선택하고 사진의 <strong>PASS</strong> 옆에 있는 비밀번호를 입력하세요. 첫 글자는 영문 소문자 u입니다.</p>
        </div>
        <a href="/images/btm-wifi.webp" target="_blank" rel="noopener noreferrer">
          <Image src="/images/btm-wifi.webp" alt="UBK 5G 와이파이 이름과 접속 비밀번호가 적힌 라벨" width={1360} height={376} unoptimized />
          접속 정보 사진 크게 보기 ↗
        </a>
      </section>
      <section className={styles.section} id="parking" aria-labelledby="parking-title">
        <p className={styles.sectionKicker}>PARKING</p>
        <h2 id="parking-title">주차타워 이용 안내</h2>
        <div className={styles.contactGrid}>
          <article className={styles.card}>
            <h3>차량 크기와 무게를 확인하세요</h3>
            <p>BTM 빌딩은 직접 입출고하는 기계식 주차장입니다. 입구 안내판에 표시된 제한은 다음과 같습니다.</p>
            <ul>
              <li>길이 5,205mm 이하</li>
              <li>너비 2,100mm 이하</li>
              <li>높이 1,850mm 이하</li>
              <li>중량 2,200kg 이하</li>
            </ul>
            <h3>진입 불가 안내 차량</h3>
            <p>GV80, 팰리세이드, 모하비, 카니발, 베라크루즈, 쌍용 스포츠 모델</p>
            <p>방문 당일 현장 안내판을 우선 확인해 주세요. 설비가 작동하는 동안에는 차량 리모컨을 사용하지 마세요.</p>
          </article>
          <a className={styles.parkingPhoto} href="/images/btm-parking.webp" target="_blank" rel="noreferrer">
            <Image src="/images/btm-parking.webp" alt="BTM 빌딩 기계식 주차장 입구와 차량 규격 안내판" width={1600} height={2133} sizes="(max-width: 760px) 90vw, 520px" />
            주차장 입구 사진 크게 보기 ↗
          </a>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="faq-title"><p className={styles.sectionKicker}>FAQ</p><h2 id="faq-title">자주 묻는 질문</h2><div className={styles.faq}><details><summary>초급과 중급은 어떻게 다른가요?</summary><p>{lessonFormats} 희망하는 반과 시간을 당근 모임에 알려주세요.</p></details><details><summary>AI나 코딩을 몰라도 되나요?</summary><p>네. 처음 배우시는 분은 초급 그룹 수업에서 기초부터 함께 실습할 수 있습니다.</p></details><details><summary>지하철로 어떻게 가나요?</summary><p>{venue.transit} 거리입니다. {venue.landmark}에 있는 {venue.name}으로 오세요.</p></details><details><summary>무엇을 가져가야 하나요?</summary><p>개인 노트북과 충전기, 가게 소개와 상품·서비스 사진을 준비해주세요. 가격, 위치, 문의 방법과 기존 홈페이지 주소가 있으면 함께 가져오세요. 중급은 필요한 기능과 개인정보를 뺀 예시 자료를 준비하세요.</p></details><details><summary>한 번에 홈페이지를 완성할 수 있나요?</summary><p>직접 실습하는 교육입니다. 첫 시간에 작업 범위를 정하고, 사이트 구성이나 업무 기능의 복잡도에 따라 여러 회차에 걸쳐 진행할 수 있습니다.</p></details>
        <details><summary>수강료 외에 추가 비용이 있나요?</summary><p>AI 도구, 도메인, 서버 등 유료 서비스가 필요한 경우 사용 전에 비용을 확인합니다.</p></details>
        <details><summary>신청과 취소는 어디서 하나요?</summary><p>당근 모임에서 신청 가능 여부를 확인하세요. 일정 변경이나 취소도 같은 모임에 문의해 주세요.</p></details><details><summary>주차할 수 있나요?</summary><p>BTM 빌딩의 타워형 기계식 주차장을 이용하실 수 있습니다. 직접 주차하는 방식입니다.</p></details><details><summary>언제 교육을 받을 수 있나요?</summary><p>{lessonSchedule}에 진행합니다. 토요일은 오후 수업만 있습니다. 예약 가능 여부는 당근에서 확인해주세요.</p></details></div></section></main></InfoShell>;
}
