import { instructor } from "@/lib/lesson-info";
import styles from "./instructor.module.css";

const history = [
  ["1996.03–2000.02", "동의대학교 전자통신공학과", "공학사"],
  ["2001.03–2003.08", "동의대학교 대학원 디지털영상학과", "공학석사(전자통신공학). 네트워크를 전공하고 컴퓨터공학을 부전공했습니다. 전산·웹·인터넷 방송 시스템 운영에 참여하고, 광고 웹사이트 설계와 구현을 주제로 석사 연구를 진행했습니다."],
  ["2004.10–2005.12", "자이언유비컴", "서버 장비 영업과 고객사 기술지원을 맡았습니다."],
  ["2006.04–2025.11", "엠투소프트", "고객 요구사항에 맞춰 출력 솔루션을 개발하고, 운영 중 발생한 장애 대응과 장기 유지보수를 담당했습니다."],
  ["2026.03–2026.09", "SBS 프런트엔드 과정", "Figma로 화면을 설계하고 HTML, CSS, JavaScript, React로 구현하는 방법과 Git을 활용한 버전 관리를 익혔습니다."],
];

export default function Instructor() {
  return (
    <section id="instructor" className={styles.section} aria-labelledby="instructor-title">
      <div className={styles.profile}>
        <strong>강사 소개</strong>
        <h2 id="instructor-title">{instructor.name}</h2>
        <p className={styles.experience}><strong>{instructor.experience}</strong></p>
        <p>{instructor.summary}</p>
        <p>수업에서도 사용자가 할 일부터 정합니다. 초급에서는 방문자가 가게 정보를 찾고 문의할 수 있는 홈페이지를 생성형 AI와 함께 만듭니다. 중급에서는 담당자가 예약을 확인하고 처리하는 관리 화면까지 구현합니다.</p>
        <div>
          <a href={instructor.profile} target="_blank" rel="noopener noreferrer">상세 이력 보기 ↗</a>
          <a href={instructor.tel}>교육 문의 {instructor.phone}</a>
        </div>
      </div>
      <div className={styles.work}>
        <h3>출력시스템 구축·운영 프로젝트</h3>
        <dl>
          <div><dt>국민연금공단</dt><dd>차세대 출력시스템 요구사항 분석, 양식 개발 및 유지보수</dd></div>
          <div><dt>신한은행</dt><dd>출력 프로그램 개발·유지보수, 운영 지원 및 장애 대응</dd></div>
          <div><dt>삼성물산</dt><dd>시스템 구축 기술지원 및 고객 대응</dd></div>
          <div><dt>현대백화점</dt><dd>출력 양식 개발</dd></div>
          <div><dt>CJ 계열사</dt><dd>유지보수, 운영 지원 및 기능 개선</dd></div>
        </dl>
        <details>
          <summary>학력과 실무 경력</summary>
          <ol>{history.map(([period, title, detail]) => (
            <li key={period}>
              <small>{period}</small>
              <h4>{title}</h4>
              <p>{detail}</p>
            </li>
          ))}</ol>
        </details>
        <details>
          <summary>개인 웹 프로젝트와 사용 기술</summary>
          <dl>
            <div><dt>커사맨 통합포털</dt><dd>PHP, HTML, CSS, JavaScript</dd></div>
            <div><dt>동부산CC 리뉴얼</dt><dd>HTML, CSS, JavaScript</dd></div>
            <div><dt>React 프로젝트</dt><dd>React, Vite</dd></div>
            <div><dt>AI Tool Hub</dt><dd>HTML, CSS, JavaScript</dd></div>
            <div><dt>회원관리 시스템</dt><dd>PHP, MySQL</dd></div>
          </dl>
        </details>
        <details>
          <summary>자격과 활용 도구</summary>
          <dl>
            <div><dt>MCP</dt><dd>Microsoft Certified Professional</dd></div>
            <div><dt>OCA</dt><dd>Oracle Certified Associate</dd></div>
            <div><dt>데이터베이스</dt><dd>Oracle, MySQL, SQL</dd></div>
            <div><dt>생성형 AI</dt><dd>ChatGPT, Claude, Gemini</dd></div>
            <div><dt>협업·설계</dt><dd>Git, GitHub, Figma</dd></div>
          </dl>
        </details>
      </div>
    </section>
  );
}
