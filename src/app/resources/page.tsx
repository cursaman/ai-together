import Link from "next/link";
import type { Metadata } from "next";
import { InfoShell } from "../info-shell";
import SubpageHero from "../subpage-hero";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "홈페이지 실습 자료실 | AI Together",
  description: "초급 홈페이지와 중급 관리자 화면 실습 예문, 배포 점검표와 학습 자료를 제공합니다.",
};

const groups = [
  { title:"내 가게 홈페이지 학습", description:"가게 소개·서비스·위치·문의 정보를 정리하고 홈페이지를 만들 때 참고하세요.", icon:"AI", links:[
    {name:"AI 기초학습",url:"https://aiterminology-rho.vercel.app/",text:"AI 용어와 핵심 개념부터 첫 프로젝트 설계까지 단계별 학습"},
    {name:"홈페이지 학습자료",url:"https://autosites-jd3d.vercel.app/",text:"홈페이지 제작을 위한 단계별 참고자료 · 모임 신청과 별도"},
    {name:"홈페이지 제작 실습",url:"https://homepages-rosy.vercel.app/",text:"기획부터 제작·배포까지 따라 하는 홈페이지 실습"},
    {name:"AI 개발 가이드",url:"https://what-to-ai.vercel.app/",text:"AI를 활용한 개발 과정과 작업 방법 안내"},
    {name:"DB·회원가입 실습",url:"https://what-to-db.vercel.app/",text:"데이터베이스와 회원가입 기능을 연결하는 실습"},
  ]},
  { title:"화면 점검에 유용한 도구", description:"디자인 분석부터 화면 기록까지 필요한 작업에 맞춰 선택하는 도구입니다.", icon:"＋", links:[
    {name:"GoFullPage",url:"https://chromewebstore.google.com/detail/gofullpage-full-page-scre/fdpohaocaechififmbbbbbknoalclacl",text:"긴 웹페이지 전체를 한 장의 이미지나 PDF로 저장"},
    {name:"ColorZilla",url:"https://chromewebstore.google.com/detail/colorzilla/bhlhnicpbhignbdhedgjhgdocnmhomnp",text:"웹페이지에서 원하는 색상을 선택해 색상 코드 확인"},
    {name:"WhatFont",url:"https://chromewebstore.google.com/detail/whatfont/jabopobgcpjmedljpbcaablpmlmfcogm",text:"마우스를 올려 웹사이트에 사용된 글꼴과 스타일 확인"},
    {name:"VisBug",url:"https://chromewebstore.google.com/detail/visbug/cdockenadnadldjbbgcallicgledbeoc",text:"화면에서 글자·간격·정렬을 직접 바꾸며 디자인 실험"},
    {name:"Responsive Viewer",url:"https://chromewebstore.google.com/detail/responsive-viewer/inmopeiepgfljkpkidclfgbgbmfcennb",text:"홈페이지를 모바일·태블릿·PC 화면 크기로 동시에 확인"},
    {name:"Loom",url:"https://chromewebstore.google.com/detail/loom-screen-recorder-sc/liecbddmkiiihnedobmlmillhodjkdmb",text:"화면과 음성을 녹화해 홈페이지 시연 영상 제작"},
  ]},
  { title:"디자인 참고 사이트", description:"웹사이트의 색상, 구성과 표현 방법을 찾아보세요.", icon:"✦", links:[
    {name:"Behance",url:"https://www.behance.net/",text:"세계 디자이너들의 웹·그래픽 프로젝트"},
    {name:"디비컷",url:"https://www.dbcut.com/bbs/index.php",text:"국내 웹사이트 디자인 사례"},
    {name:"GDWEB",url:"https://www.gdweb.co.kr/main/",text:"국내 우수 웹·모바일 디자인"},
    {name:"Awwwards",url:"https://www.awwwards.com/",text:"해외의 창의적인 웹 디자인과 인터랙션"},
    {name:"Pinterest",url:"https://www.pinterest.co.kr/",text:"색상·레이아웃·로고 아이디어 수집"},
  ]},
  { title:"웹 개발 문서", description:"HTML, CSS와 JavaScript의 정확한 사용법을 확인하세요.", icon:"</>", links:[
    {name:"MDN Web Docs",url:"https://developer.mozilla.org/ko/",text:"웹 표준 문서와 상세한 사용 예제"},
    {name:"W3Schools",url:"https://www.w3schools.com/",text:"웹 언어별 기본 문법과 실습 예제"},
    {name:"Can I use?",url:"https://caniuse.com/",text:"기능별 브라우저 지원 여부 확인"},
    {name:"Google Style Guides",url:"https://google.github.io/styleguide/",text:"언어별 코드 작성 규칙과 권장 방식"},
    {name:"jQuery",url:"https://jquery.com/",text:"jQuery 공식 문서와 다운로드"},
    {name:"cdnjs",url:"https://cdnjs.com/",text:"JavaScript·CSS 라이브러리 CDN 검색"},
  ]},
  { title:"아이콘 참고 사이트", description:"홈페이지에 어울리는 아이콘을 검색해보세요.", icon:"◎", links:[
    {name:"Font Awesome",url:"https://fontawesome.com/",text:"웹과 앱에서 사용하는 범용 아이콘"},
    {name:"Flaticon",url:"https://www.flaticon.com/",text:"다양한 스타일의 아이콘과 아이콘 묶음"},
    {name:"Iconmonstr",url:"https://iconmonstr.com/",text:"단순하고 깔끔한 무료 아이콘"},
    {name:"Iconfinder",url:"https://www.iconfinder.com/search?q=sns",text:"SNS를 포함한 주제별 아이콘 검색"},
  ]},
];

export default function ResourcesPage() {
  return <InfoShell><main className={styles.main} id="main-content">
    <SubpageHero eyebrow="LEARNING & CREATION RESOURCES" title={<>홈페이지<br />실습 자료실</>} description="예문 속 업종과 기능을 내 프로젝트에 맞게 바꿔 보세요. 한 번에 한 가지씩 요청하고 결과를 확인해 주세요." image="/images/studio/tools.webp" imageAlt="색상 견본과 홈페이지 시안이 담긴 도구함 일러스트" />
    <section className={styles.practice} aria-labelledby="practice-title">
      <h2 id="practice-title">첫 요청부터 공개까지</h2>
      <Link href="/setup">계정과 프로그램 준비하기 →</Link>
      <div className={styles.grid}>
        <article>
          <h3>초급 · 꽃집 홈페이지</h3>
          <p><Link href="/#domains">도메인 등록과 검색 도구 보기 →</Link></p>
          <p>꽃집 이름과 사진, 영업시간을 준비하세요. 먼저 ChatGPT에서 소개 문구를 정리하고 Codex에 아래처럼 요청해 보세요.</p>
          <blockquote>작은 꽃집을 소개하는 홈페이지를 만들어 줘. 대표 꽃다발 3개와 가격을 카드로 보여주고, 아래에는 영업시간과 위치를 넣어 줘. 휴대폰에서는 한 줄에 한 상품씩 보여 줘.</blockquote>
        </article>
        <article>
          <h3>중급 · 예약 관리 화면</h3>
          <p>예약을 받고 처리하는 순서를 적으세요. 실제 고객 정보 없이 화면부터 만들어 봅니다.</p>
          <blockquote>기존 홈페이지에 관리자용 예약 목록을 추가해 줘. 가상 예약 5건으로 날짜와 처리 상태를 보여 주고, 대기 중인 예약만 골라 승인할 수 있게 해 줘. 실제 데이터 연결과 배포는 보류해 줘.</blockquote>
        </article>
      </div>
      <details><summary>수정하거나 오류를 해결할 때</summary>
        <p>어느 화면에서 무엇을 했는지, 예상한 결과와 실제 결과가 어떻게 다른지 알려주세요. 오류 메시지에서 개인 정보와 비밀키를 지운 뒤 전달하세요.</p>
        <blockquote>휴대폰에서 가격이 사진과 겹쳐 보여. 원인을 확인하고 상품 카드만 수정해 줘. 다른 화면은 유지하고 PC와 모바일에서 확인한 결과를 알려 줘.</blockquote>
      </details>
      <details><summary>GitHub 저장과 Vercel 배포 점검표</summary>
        <ol>
          <li>수정한 파일과 사진을 확인하고 비밀번호, 비밀키, 실제 고객 자료가 없는지 확인합니다.</li>
          <li>빌드와 주요 버튼을 검사합니다. 관리자 기능은 권한 없는 사용자가 접근하지 못하는지 확인합니다.</li>
          <li>대상 저장소와 브랜치를 확인하고 GitHub에 저장합니다.</li>
          <li>Vercel에서 해당 변경의 배포가 완료되면 운영 주소를 PC와 휴대전화에서 다시 열어 봅니다.</li>
        </ol>
      </details>
      <Link href="/#examples">과정별 제작 예시 보기 →</Link>
    </section>
    <section className={styles.section} aria-label="참고 사이트 목록">{groups.map((group)=><div className={styles.group} key={group.title}><div className={styles.groupHeading}><span aria-hidden="true">{group.icon}</span><div><h2>{group.title}</h2><p>{group.description}</p></div></div><div className={styles.grid}>{group.links.map((link)=><a href={link.url} target="_blank" rel="noreferrer" key={link.name}><div><strong>{link.name}</strong><p>{link.text}</p></div><span aria-hidden="true">↗</span></a>)}</div></div>)}</section>
    <aside className={styles.notice}><span aria-hidden="true">!</span><div><h2>사용 전에 확인해주세요</h2><p>사이트마다 무료·유료 범위와 출처 표시 조건이 다릅니다. 이미지와 아이콘을 내려받아 사용할 때는 해당 사이트의 라이선스를 먼저 확인해주세요.</p></div></aside>
  </main></InfoShell>;
}
