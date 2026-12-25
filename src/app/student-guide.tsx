import Image from "next/image";
import Link from "next/link";
import { tuition } from "@/lib/lesson-info";
import StudioIcon from "./studio-icon";
import styles from "./student-guide.module.css";

const costs = [
  ["제작·유지보수", "직접 수정할 부분과 외부에 맡길 부분을 나누고, 필요한 작업만 견적을 받아 보세요."],
  ["도메인", "개인 주소를 쓰려면 첫해 등록비와 다음 해 갱신비를 비교하세요."],
  ["웹호스팅", "사업용 사이트를 운영할 수 있는 요금제인지, 방문량이 늘면 추가 비용이 드는지 확인하세요."],
  ["외부 API", "지도 조회나 알림 발송 등 기능별 무료 한도와 초과 요금, 월 사용량을 확인하세요."],
  ["데이터베이스", "예약이나 주문을 저장한다면 저장 용량과 백업 비용을 확인하세요."],
  ["AI 도구", "월 구독료와 이미지 생성 등 사용량에 따라 따로 내는 비용을 구분하세요."],
];

const questions = [
  ["코딩을 해 본 적이 없어도 되나요?", "네. 초급은 가게 이름과 사진을 준비하고 AI에 원하는 화면을 말로 설명하는 것부터 시작합니다. 개인 노트북과 충전기를 가져오세요."],
  ["초급과 중급 중 무엇을 신청할까요?", "소개 페이지를 만들거나 사진·문구를 바꾸고 싶다면 초급 4명 내외 그룹 수업을, 외부 API를 연결하거나 관리자·예약 기능을 추가하려면 중급 1:1 교습을 추천합니다."],
  ["한 번만 신청해도 되나요?", "네. 1회씩 신청할 수 있습니다. 당근 모임에서 원하는 날짜와 시간을 확인하고 이번 수업에서 해 보고 싶은 작업을 알려 주세요."],
  ["홈페이지를 완성하려면 몇 번 수강해야 하나요?", "준비한 자료와 필요한 기능에 따라 달라집니다. 소개 페이지 한 장을 먼저 공개하고 예약 기능처럼 시간이 더 필요한 작업은 나눠 진행할 수 있어요."],
  ["기존 홈페이지도 수정할 수 있나요?", "사이트 주소와 사용 중인 제작 도구, 소스 수정 권한을 확인해 주세요. 외부 업체가 관리하는 경우 작업 가능한 범위를 먼저 확인합니다."],
  ["홈페이지와 도메인은 누가 관리하나요?", "본인 계정에 소스와 배포 프로젝트를 저장하고 도메인 등록자와 관리 권한을 확인하는 방법을 배웁니다. 기존 사이트의 소유권은 제작 계약과 등록 내역을 확인하세요."],
  ["수강료 외에 매달 내는 비용이 있나요?", "선택한 호스팅과 AI 도구, 데이터베이스 요금제에 따라 달라집니다. 도메인 비용은 등록·갱신 시 따로 확인하세요."],
  ["수업 후 혼자 수정하다 문제가 생기면 어떻게 하나요?", "수정 전 저장한 버전과 변경한 파일을 비교하세요. 자료실의 백업·복구 순서에 따라 테스트 화면에서 먼저 확인한 후 다시 공개하세요."],
];

function Art({ name }: { name: "audience" | "costs" | "faq" }) {
  return <Image src={`/images/studio/${name}.webp`} alt="" width={720} height={480} sizes="(max-width: 760px) 80vw, 360px" />;
}

export function Audience() {
  return <section className={styles.block} id="audience" aria-labelledby="audience-title">
    <Art name="audience" />
    <div>
      <h2 id="audience-title">이런 분께 추천합니다</h2>
      <p>제작 비용이 부담스러운 소상공인부터 퇴직 후 새로운 기술을 배우는 분까지, 직접 해 보고 싶은 일에 맞춰 시작하세요.</p>
      <Link href="/guide#basic"><StudioIcon name="web" />첫 홈페이지를 만들거나 가게 사진과 가격을 직접 바꾸고 싶어요.<b>초급 →</b></Link>
      <Link href="/guide#advanced"><StudioIcon name="chart" />외부 데이터를 연결하고 예약과 고객 정보를 관리하고 싶어요.<b>중급 →</b></Link>
      <nav aria-label="수강 전 확인"><a href="#costs">운영 비용 ↓</a><a href="#faq">자주 묻는 질문 ↓</a></nav>
    </div>
  </section>;
}

export function Costs() {
  return <section className={styles.block} id="costs" aria-labelledby="costs-title">
    <div>
      <h2 id="costs-title">홈페이지 운영 비용</h2>
      <p>수강료는 1회 2시간 {tuition}입니다. 홈페이지 운영비는 선택한 서비스에 따라 별도로 발생합니다.</p>
      <Art name="costs" />
    </div>
    <div>
      <dl>{costs.map(([title, body]) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl>
      <nav aria-label="비용 관련 안내"><a href="#domains">도메인 등록처 비교 ↑</a><Link href="/payment">수강료 안내 →</Link></nav>
    </div>
  </section>;
}

export function FAQ() {
  return <section className={styles.block} id="faq" aria-labelledby="faq-title">
    <div>
      <h2 id="faq-title">자주 묻는 질문</h2>
      <Art name="faq" />
      <nav aria-label="추가 안내"><Link href="/resources#practice-title">실습 자료실 →</Link><Link href="/contact">교육 문의 →</Link></nav>
    </div>
    <div>{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>;
}
