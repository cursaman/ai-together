import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { InfoShell } from "../info-shell";
import Preparation from "./preparation";
import Checklist, { PrepareActions } from "./checklist";
import styles from "./setup.module.css";

export const metadata = pageMeta("/setup");

export default function SetupPage() {
  return <InfoShell><main id="main-content" className={styles.main}>
    <div className={styles.intro}>
      <div>
        <p className={styles.kicker}>첫 수업 안내</p>
        <h1>수업 준비하기</h1>
        <p>개인 노트북과 충전기를 꼭 챙겨 주세요. 설치나 계정 연결이 어렵다면 수업에서 함께 진행할 수 있습니다.</p>
        <p>먼저 이메일과 로그인 상태를 확인하고, 문서 폴더 안에 빈 폴더 <b>ai-together</b>를 만들어 주세요. 가게 사진은 따로 모아 두세요.</p>
        <nav className={styles.shortcuts} aria-label="준비 순서">
          <a href="#tools">프로그램 다운로드 ↓</a>
          <a href="#optional">선택 도구 ↓</a>
          <a href="#accounts">계정 준비 ↓</a>
          <a href="#materials">과정별 자료 ↓</a>
          <a href="/ai-together-2027.pdf" download>교육과정 PDF ↓</a>
          <a href="#help">설치가 안 될 때 ↓</a>
        </nav>
      </div>
      <Checklist />
    </div>
    <PrepareActions />
    <Preparation />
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
    <section id="help" aria-labelledby="help-title">
      <h2 id="help-title">설치가 안 될 때</h2>
      <details>
        <summary>명령을 찾을 수 없다고 나와요.</summary>
        <p>설치가 끝났는지 확인한 후 명령 창을 닫고 새로 열어 다시 입력하세요. Windows에서 npm 실행이 차단되면 명령 프롬프트에서 npm.cmd -v를 입력해 보세요.</p>
      </details>
      <details>
        <summary>회사 노트북이라 설치 권한이 없어요.</summary>
        <p>설치 가능한 프로그램을 회사 담당자에게 먼저 확인하세요. 승인이 어렵다면 수업 전에 사용 가능한 브라우저와 노트북 환경을 알려 주세요.</p>
      </details>
      <details>
        <summary>결제 화면이 나오거나 설치 중 오류가 생겼어요.</summary>
        <p>결제는 미루고 문제가 생긴 프로그램 이름과 오류 문구를 기록하세요. 화면을 공유할 때는 이메일, 비밀번호, 인증 코드와 API 키를 가려 주세요.</p>
      </details>
      <Link href="/contact">수업 준비 문의하기 →</Link>
    </section>
    <nav aria-label="수업 관련 안내">
      <Link href="/resources">실습 자료실 →</Link>
      <Link href="/#lesson-guide">시간표와 수강료 →</Link>
      <Link href="/contact">장소·주차·와이파이 →</Link>
    </nav>
  </main></InfoShell>;
}
