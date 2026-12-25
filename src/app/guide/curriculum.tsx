import Link from "next/link";
import styles from "../info-page.module.css";

const courses = [
  {
    id: "basic", name: "초급 · 홈페이지 제작과 검색 등록", format: "4명 내외 그룹 교육",
    steps: [
      ["작업 환경 준비", "수업용 계정과 홈페이지를 만들 폴더를 확인합니다."],
      ["ChatGPT로 기획", "방문자와 목적을 정하고 소개, 메뉴, 위치 등 필요한 정보를 정리합니다."],
      ["Codex로 첫 화면 제작", "원하는 배치와 분위기를 문장으로 설명하고 결과를 살펴봅니다."],
      ["AI 이미지 제작과 디자인 수정", "AI로 가게 배너를 만들고, 사진과 문구를 바꾼 뒤 휴대전화에서도 글자와 버튼을 확인합니다."],
      ["GitHub에 저장하고 Vercel에 공개", "작업한 파일을 저장소에 올리고 배포 주소를 휴대전화에서 열어 봅니다."],
      ["도메인 등록과 연결", "원하는 주소의 등록비와 갱신비를 비교합니다. 보유한 주소가 있다면 Vercel에 추가하고 DNS 설정을 확인합니다."],
      ["검색엔진 최적화(SEO)", "페이지마다 제목과 설명을 쓰고 사이트맵에 공개할 주소가 담겼는지 확인합니다."],
      ["생성형 AI 검색 최적화(GEO)", "고객이 자주 묻는 질문에 구체적으로 답하고 서비스 지역과 이용 조건을 글로 정리합니다."],
      ["구글·네이버 검색 등록", "Google Search Console과 네이버 서치어드바이저에서 사이트 소유권을 확인하고 사이트맵을 제출합니다. 주요 페이지의 수집 요청도 실습합니다."],
      ["QR코드와 디지털 명함", "최종 공개 주소로 QR코드를 만들고 명함에 배치한 뒤 휴대전화로 스캔해 확인합니다."],
      ["유지보수와 백업·복구", "수정 전 소스와 사진을 백업합니다. 가격을 바꾸고 이전 버전으로 복구하는 연습을 한 뒤 최종본을 다시 배포합니다."],
    ],
  },
  {
    id: "advanced", name: "중급 · 관리자 및 업무 시스템", format: "1:1 맞춤 교습",
    steps: [
      ["업무 흐름 정리", "기존 사이트를 살펴보고 예약 접수처럼 개선할 업무를 정합니다."],
      ["데이터 구조 설계", "날짜와 처리 상태 등 필요한 항목을 정하고 Supabase를 연결합니다."],
      ["관리자 로그인과 권한", "방문자와 관리자가 각각 볼 수 있는 정보와 할 수 있는 일을 구분합니다."],
      ["목록과 편집 화면", "가상 자료를 등록하고 검색, 수정, 삭제 기능을 점검합니다."],
      ["업무 기능 연결", "예약 승인, 주문 처리, 재고 변경 중 필요한 기능을 구현합니다."],
      ["현황 확인과 자동화", "처리 대기 건수를 표시하고 반복 작업을 줄일 방법을 찾습니다."],
      ["검사와 배포", "권한별 동작과 오류 상황을 확인한 뒤 배포하고 실제 주소에서 다시 점검합니다."],
      ["방문 경로와 문의 분석", "Google Analytics를 연결하고 어떤 경로로 방문했는지, 문의 버튼을 얼마나 눌렀는지 살펴봅니다."],
      ["SEO·GEO 심화", "검색어와 방문 페이지를 비교해 제목과 본문을 다듬고, 고객이 자주 묻는 질문과 답변을 보완합니다."],
    ],
  },
];

export default function Curriculum() {
  return <section className={styles.section} aria-labelledby="curriculum-title">
    <h2 id="curriculum-title">과정별 학습 순서</h2>
    <p>단계 번호는 학습 순서이며 수업 횟수와는 다릅니다. 1회씩 신청할 수 있으며, 경험과 작업 범위에 따라 필요한 단계부터 진행합니다.</p>
    <div className={styles.grid}>
      {courses.map(course => <article key={course.id} id={course.id} className={styles.track}>
        <p>{course.format}</p>
        <h3>{course.name}</h3>
        <ol>{course.steps.map(([title, text]) => <li key={title}>
          <strong>{title}</strong><p>{text}</p>
        </li>)}</ol>
        {course.id === "basic" && <p><Link href="/#domains">도메인 등록 사이트 3곳 보기 →</Link></p>}
        <Link href="/setup#materials">과정별 준비물 확인 →</Link>
      <p><Link href="/resources#practice-title">실습 예문과 점검표 →</Link></p>
      </article>)}
    </div>
  </section>;
}
