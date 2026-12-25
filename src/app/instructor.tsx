import { instructor } from "@/lib/lesson-info";
import styles from "./instructor.module.css";

const history = [
  ["2001.03–2003.08", "동의대학교 대학원", "네트워크를 전공하고 컴퓨터공학을 부전공했습니다. 전산·웹·인터넷 방송 시스템 운영에 참여하고, 광고 웹사이트 설계와 구현을 주제로 석사 연구를 진행했습니다."],
  ["2004.10–2005.12", "자이언유비컴", "서버 장비 영업과 설치, 고객사 기술지원을 맡았습니다."],
  ["2006.04–2025.11", "엠투소프트", "고객 요구사항에 맞춰 출력 솔루션을 개발하고, 운영 중 발생한 장애 대응과 장기 유지보수를 담당했습니다."],
  ["2026.03–2026.09", "SBS 프런트엔드 과정", "HTML·CSS·JavaScript와 React를 바탕으로 웹 화면 구현과 UI 설계 역량을 확장했습니다."],
];

export default function Instructor() {
  return (
    <section id="instructor" className={styles.section} aria-labelledby="instructor-title">
      <div className={styles.profile}>
        <strong>강사 소개</strong>
        <h2 id="instructor-title">{instructor.name}</h2>
        <p className={styles.experience}><strong>솔루션 실무 20년 이상</strong> <strong>고객지원 3,000회 이상</strong></p>
        <p>고객 요구사항 분석부터 솔루션 개발, 기술지원과 운영까지 담당했습니다.</p>
        <p>이 경험을 바탕으로 기업 홈페이지와 업무 시스템을 설계하고, 웹 제작과 생성형 AI를 연결한 실습 교육을 기획합니다.</p>
        <div>
          <a href={instructor.profile} target="_blank" rel="noopener noreferrer">상세 이력 보기 ↗</a>
          <a href={instructor.tel}>교육 문의 {instructor.phone}</a>
        </div>
      </div>
      <div className={styles.work}>
        <h3>주요 수행 프로젝트</h3>
        <dl>
          <div><dt>국민연금공단</dt><dd>차세대 출력시스템 양식 개발 및 테스트</dd></div>
          <div><dt>신한은행</dt><dd>출력 프로그램 개발 및 운영 지원</dd></div>
          <div><dt>삼성물산</dt><dd>기술지원</dd></div>
          <div><dt>현대백화점</dt><dd>양식 개발</dd></div>
          <div><dt>CJ 계열사</dt><dd>유지보수</dd></div>
        </dl>
        <details>
          <summary>학력 및 경력 보기</summary>
          <ol>{history.map(([period, title, detail]) => (
            <li key={period}>
              <small>{period}</small>
              <h4>{title}</h4>
              <p>{detail}</p>
            </li>
          ))}</ol>
        </details>
      </div>
    </section>
  );
}
