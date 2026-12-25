import Link from "next/link";
import { InfoShell } from "../info-shell";
import Checklist from "./checklist";
import styles from "./setup.module.css";

export const metadata = {
  title: "수업 준비하기 | AI Together",
  description: "홈페이지 실습에 필요한 준비물과 과정별 자료, 계정과 프로그램 설정 방법을 확인하세요.",
};

const tools = [
  ["Google 계정", "수업에 사용할 이메일을 정하고 받은편지함이 열리는지 확인하세요. 가입 인증 메일을 이 주소에서 확인합니다.", "계정 확인", "https://accounts.google.com/"],
  ["Chrome", "노트북 운영체제에 맞춰 설치하세요. 개인 계정과 구분하고 싶다면 수업용 프로필을 만들어 사용하세요.", "설치하기", "https://www.google.com/chrome/"],
  ["ChatGPT", "로그인한 뒤 만들고 싶은 사이트와 방문자를 설명하고 첫 화면에 필요한 내용을 정리해 보세요.", "열기", "https://chatgpt.com/"],
  ["Codex", "홈페이지 코드를 만들고 수정할 때 사용합니다. 공식 안내에서 내 기기에 맞는 실행 방법을 확인하세요. 실습할 폴더는 수업에서 함께 엽니다.", "시작 안내", "https://developers.openai.com/codex/quickstart/"],
  ["Git", "수정 이력을 기록하는 프로그램입니다. 운영체제에 맞는 버전을 설치하고 터미널에서 git --version을 입력해 버전이 표시되는지 확인하세요.", "설치하기", "https://git-scm.com/downloads/"],
  ["GitHub", "홈페이지 소스를 보관합니다. 계정을 만들고 이메일 인증을 완료하세요. 기존 계정이 있으면 로그인만 확인하세요.", "가입하기", "https://github.com/signup"],
  ["Vercel", "홈페이지를 인터넷에 공개할 때 사용합니다. GitHub 계정으로 가입할 수 있습니다. 실습용 저장소 연결과 배포는 수업에서 진행합니다.", "가입하기", "https://vercel.com/signup"],
  ["Supabase", "중급에서 로그인이나 데이터 저장이 필요할 때 사용합니다. 프로젝트 생성과 권한 설정은 작업 범위를 정한 뒤 함께 진행하세요.", "열기", "https://supabase.com/dashboard"],
];

export default function SetupPage() {
  return <InfoShell><main id="main-content" className={styles.main}>
    <div className={styles.intro}>
      <div>
        <p className={styles.kicker}>첫 수업 안내</p>
        <h1>수업 준비하기</h1>
        <p>개인 노트북과 충전기를 꼭 챙겨 주세요. 설치나 계정 연결이 어렵다면 수업에서 함께 진행할 수 있습니다.</p>
        <a href="#tools">프로그램 설치와 계정 준비 ↓</a>
      </div>
      <Checklist />
    </div>
    <section id="materials" aria-labelledby="materials-title">
      <h2 id="materials-title">과정에 맞춰 준비해 주세요</h2>
      <div className={styles.cards}>
        <article>
          <h3>초급 · 홈페이지 제작과 검색 등록</h3>
          <p>가게 이름과 소개 문구, 사용 가능한 사진, 영업시간과 문의 방법을 준비하세요. 검색 등록 실습에는 구글과 네이버 계정이 필요합니다.</p>
          <p>원하는 주소를 2~3개 생각해 오세요. 도메인은 미리 구매하지 않아도 됩니다. 이미 소유한 경우 DNS 설정에 접근할 수 있는지 확인하세요.</p>
          <p><Link href="/#domains">도메인 등록 사이트 비교하기 →</Link></p>
          <Link href="/guide#basic">초급 학습 순서 →</Link>
        </article>
        <article>
          <h3>중급 · API 연동과 관리자·업무 시스템</h3>
          <p>새로 만들 사이트의 예시나 수정할 사이트 주소를 준비하세요. 기존 사이트는 수정 권한을 확인하고, 고객 정보는 가상 자료로 바꿔 주세요.</p>
          <p>API 실습은 연결할 서비스와 화면에 보여 줄 정보 한 가지를 정해 오세요. 사용하려는 API의 문서 주소가 있으면 준비하세요. 체험 예제에는 가입이나 키 발급이 필요 없습니다.</p>
          <p><Link href="/resources#api-lab">예약 조회 API 체험 →</Link></p>
          <Link href="/guide#advanced">중급 학습 순서 →</Link>
        </article>
      </div>
    </section>
    <section id="tools" aria-labelledby="tools-title">
      <h2 id="tools-title">프로그램 설치와 계정 준비</h2>
      <p>항목을 눌러 준비 방법을 확인하세요. 비밀번호와 인증 코드는 본인이 직접 입력하세요. 유료 서비스가 필요하면 결제 전에 함께 확인합니다.</p>
      {tools.map(([name, description, action, url], i) => (
        <details key={name}>
          <summary>{name} <small>{name === "Supabase" ? "중급 선택" : i < 2 ? "수업 전 확인" : "공통 실습"}</small></summary>
          <p>{description}</p>
          <a href={url} target="_blank" rel="noreferrer">{name} {action} ↗</a>
        </details>
      ))}
    </section>
    <nav aria-label="수업 관련 안내">
      <Link href="/resources">실습 자료실 →</Link>
      <Link href="/#lesson-guide">시간표와 수강료 →</Link>
      <Link href="/contact">장소·주차·와이파이 →</Link>
    </nav>
  </main></InfoShell>;
}
