import Link from "next/link";
import styles from "../info-page.module.css";

const courses = [
  {
    id: "basic", name: "초급 · 홈페이지 기초 제작", format: "4명 내외 그룹 교육",
    steps: [
      ["작업 환경 준비", "수업용 계정과 홈페이지를 만들 폴더를 확인합니다."],
      ["ChatGPT로 기획", "방문자와 목적을 정하고 소개, 메뉴, 위치 등 필요한 정보를 정리합니다."],
      ["Codex로 첫 화면 제작", "원하는 배치와 분위기를 문장으로 설명하고 결과를 살펴봅니다."],
      ["내용과 디자인 수정", "사진과 문구를 바꾸고 휴대전화에서도 글자와 버튼을 확인합니다."],
      ["Git과 GitHub에 저장", "변경 내용을 기록하고 내 저장소에서 최신 파일을 확인합니다."],
      ["Vercel에 공개", "저장소를 연결해 배포하고 휴대전화로 실제 주소를 열어 봅니다."],
      ["수정하고 다시 배포", "영업시간이나 가격을 직접 바꾸고 공개 페이지에 반영됐는지 확인합니다."],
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
    ],
  },
];

export default function Curriculum() {
  return <section className={styles.section} aria-labelledby="curriculum-title">
    <h2 id="curriculum-title">과정별 학습 순서</h2>
    <p>아래 7단계는 실습 순서입니다. 1회씩 신청할 수 있으며, 경험과 작업 범위에 따라 필요한 단계부터 진행합니다.</p>
    <div className={styles.grid}>
      {courses.map(course => <article key={course.id} id={course.id} className={styles.track}>
        <p>{course.format}</p>
        <h3>{course.name}</h3>
        <ol>{course.steps.map(([title, text]) => <li key={title}>
          <strong>{title}</strong><p>{text}</p>
        </li>)}</ol>
        <Link href="/setup#materials">과정별 준비물 확인 →</Link>
      </article>)}
    </div>
  </section>;
}
