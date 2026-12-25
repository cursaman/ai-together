import { education, pageMeta } from "@/lib/site";
import { Audience, Costs, FAQ } from "./student-guide";
import SearchLesson from "./search-lesson";
import StudioIcon from "./studio-icon";
import Instructor from "./instructor";
import ShowcaseGallery from "./showcase-gallery";
import { daangnUrl, lessonFormats, lessonSchedule, timetable, tuition, venue, mapUrl } from "@/lib/lesson-info";
import Image from "next/image";
import Link from "next/link";
import HeroSwiper from "./hero-swiper";
import ResourceBar from "./resource-bar";
import SiteHeader from "./site-header";
import { getPublishedReviews } from "@/lib/reviews";

export const metadata = pageMeta("/");

const steps = [
  { icon: "book", number: "01", title: "배울 내용 고르기", text: "처음 만들면 초급, 기존 사이트에 기능을 더하려면 중급을 선택하세요." },
  { icon: "chat", number: "02", title: "당근에서 신청", text: "원하는 날짜와 시간을 당근 모임에서 확인하고 신청해요." },
  { icon: "laptop", number: "03", title: "직접 실습하기", text: "노트북으로 내 사이트를 만들고 수정한 결과를 함께 확인해요." },
 ] as const;

const firstCohortProjects = [
  { title: "가위닥터 사사끼", category: "가위 연마·수리", description: "미용·애견 가위 연마와 수리 서비스, 택배 접수 방법을 소개하는 홈페이지입니다.", href: "https://groompick-kappa.vercel.app/" },
  { title: "바른골프피팅센터 동래점", category: "골프 피팅", description: "클럽 피팅·수리·그립 교체 서비스와 센터 위치, 상담 정보를 안내하는 홈페이지입니다.", href: "https://barun-fitting-dongnae.vercel.app/" },
  { title: "인지아이앤에스", category: "제조 디지털 혁신", description: "디지털 트윈, 스마트팩토리, 산업 IoT 등 제조 디지털 혁신 사업을 소개하는 기업 홈페이지입니다.", href: "https://ingins-5b3f.vercel.app/" },
];

const secondCohortProjects = [
  {
    title: "한국안전교육",
    category: "안전교육",
    description: "양산 건설업 기초안전보건교육 일정과 준비물을 안내합니다.",
    href: "https://korea-safety-web.vercel.app/",
  },
  {
    title: "돌봄 준비 안내서",
    category: "돌봄·요양",
    description: "방문요양센터 개설 기준과 요양보호사 자격증 취득 절차를 안내합니다.",
    href: "https://dolbom-guide.vercel.app/",
  },
  {
    title: "PC픽",
    category: "PC 사양·가격 비교",
    description: "FHD, QHD, 4K 게이밍 PC의 사양과 국내 판매가를 비교할 수 있습니다.",
    href: "https://pcpik.vercel.app/",
  },
];

const cohorts = [
  {
    id: "third-cohort-title",
    label: "3기",
    status: "도메인 연결",
    title: "3기 참여자가 직접 만든 작품",
    description: "직접 만든 홈페이지에 자체 도메인을 연결해 공개했어요.",
    projects: [
      {
        title: "유진코트",
        category: "기계·설비 도장",
        description: "기계·설비 도장 사례를 소개합니다. Vercel에 자체 도메인을 연결하고 구글·네이버 검색 등록을 마쳤습니다.",
        href: "https://www.yujincoat.com/",
      },
      {
        title: "현주에듀랩",
        category: "교육 프로그램",
        description: "학교·교육기관·기업을 위한 안전·환경·AI 활용 교육 프로그램과 교육자료를 소개하는 홈페이지입니다.",
        href: "https://hyunjulab.com/",
      },
      {
        title: "가위닥터 사사끼",
        category: "가위 연마·수리",
        description: "헤어·애견 미용 가위 연마와 판매, 수리 접수 방법을 안내합니다.",
        href: "https://gawidoctor.co.kr/",
      },
      {
        title: "부산 피팅",
        category: "골프 피팅",
        description: "부산 동래 바른골프피팅센터의 정밀 피팅 서비스와 시타 예약 방법을 안내합니다.",
        href: "https://www.busanfitting.com/",
      },
      {
        title: "굿피쉬",
        category: "수산물 판매",
        description: "‘죽은척하는생선가게’의 생선 손질 과정과 상품을 소개하고 온라인 구매와 라이브 방송으로 연결합니다.",
        href: "https://www.goodfish.kr/",
      },
      {
        title: "마린컨버전",
        category: "해양 전문 홈페이지",
        description: "부산·경남·울산을 중심으로 중고어선 매매, 어선 리뉴얼, FRP 자원순환 사업을 소개하는 홈페이지입니다.",
        href: "https://marinecv.co.kr/",
      },
    ],
  },
  {
    id: "second-cohort-title",
    label: "2기",
    status: "Vercel 공개",
    title: "2기 참여자가 직접 만든 작품",
    description: "안전교육, 돌봄 준비, 게이밍 PC 비교를 주제로 참여자가 만든 사이트입니다.",
    projects: secondCohortProjects,
  },
  {
    id: "cohort-title",
    label: "1기",
    status: "Vercel 공개",
    title: "1기 참여자가 직접 만든 작품",
    description: "가위 수리점, 골프 피팅센터, 기업 소개까지. 참여자가 자신의 사업을 소개하기 위해 직접 제작하고 공개한 홈페이지입니다.",
    projects: firstCohortProjects,
  },
];

export default async function Home() {
  const reviews = await getPublishedReviews(3);


  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(education).replace(/</g, "\\u003c") }} />
    <ResourceBar />
    <SiteHeader />
    <main id="main-content" className="home-editorial">
      <section className="market-hero conversion-hero" aria-labelledby="hero-title">
        <div className="market-hero-copy">
          <p>소상공인·개인사업자를 위한 AI 실습 교육</p>
          <h1 id="hero-title">AI로 홈페이지 제작부터<br />검색 등록까지</h1>
          <span>초급에서는 내 가게 홈페이지에 도메인을 연결하고 구글과 네이버에 등록해요. 중급에서는 외부 API를 연결해 예약과 주문을 관리하는 사이트를 만들어요.</span>
          <strong className="hero-beginner"><a href="#lesson-guide">{lessonSchedule} · 시간표 보기 ↓</a></strong>
          <div className="hero-choice-card">
            <a href={daangnUrl} target="_blank" rel="noreferrer">당근에서 신청하기 ↗</a>
            <a href="#courses">교육과정 비교 ↓</a>
          </div>
        </div>
        <div className="hero-media">
          <HeroSwiper />
        </div>
      </section>

      <section className="proof-strip" aria-label="모임 핵심 정보"><span><StudioIcon name="group" /><b>초급 그룹 · 중급 1:1</b>실습 중심 교육</span><span><StudioIcon name="wallet" /><b>1회 {tuition}</b>수업당 2시간</span><span><StudioIcon name="laptop" /><b>개인 노트북 필수</b>충전기 지참</span><span><StudioIcon name="pin" /><b><a href="#location">{venue.name} ↓</a></b>사직역 도보 약 10분</span></section>

      <Audience />

      <section className="paths" id="courses" aria-labelledby="courses-title">
        <div className="market-heading"><div><p>교육과정</p><h2 id="courses-title">어디서 시작할까요?</h2></div>
          <a href="#examples">과정별 제작 예시 보기 ↓</a>
        </div>
        <div className="path-grid">
          <article>
            <Image className="course-art" src="/images/studio/basic.webp" width={1200} height={800} sizes="(max-width: 760px) 90vw, 42vw" alt="꽃집 홈페이지의 PC와 모바일 화면 일러스트" />
            <strong>초급 · 4명 내외 그룹 교육</strong>
            <h3>홈페이지 제작과 검색 등록</h3>
            <p>홈페이지가 처음이라면 가게 소개와 사진부터 준비하세요. AI에 원하는 화면을 설명하고 직접 수정하면서 배웁니다.</p>
            <ul>
              <li>메뉴와 페이지 구성, AI에게 요청할 문장 작성</li>
              <li>AI로 배너 이미지 만들기, 문구 수정과 모바일 점검</li>
              <li>GitHub에 저장하고 Vercel에 배포한 뒤 도메인 연결</li>
              <li>SEO·GEO 기초와 구글·네이버 검색 등록 실습</li>
              <li>명함용 QR코드 제작, 홈페이지 수정과 백업·복구</li>
            </ul>
            <p><b>실습 예시</b> 가게 소개, 메뉴판, 오시는 길이 담긴 홈페이지</p>
            <div className="course-links"><Link href="/guide#basic">초급 학습 순서 →</Link><a href={daangnUrl} target="_blank" rel="noreferrer">당근에서 초급반 신청 ↗</a></div>
          </article>
          <article>
            <Image className="course-art" src="/images/studio/admin.webp" width={1200} height={800} sizes="(max-width: 760px) 90vw, 42vw" alt="주문 관리와 매출 현황을 보여주는 관리자 화면 일러스트" />
            <strong>중급 · 1:1 맞춤 교습</strong>
            <h3>API 연동과 관리자·업무 시스템</h3>
            <p>다른 서비스의 데이터를 받아 보여주는 사이트를 만들거나 기존 홈페이지에 관리 기능을 더합니다. 내 업무에 필요한 기능부터 골라 실습해요.</p>
            <ul>
              <li>지도·공공데이터 등 외부 API를 연결한 사이트 제작</li>
              <li>관리자 로그인, 접근 권한과 게시물 관리</li>
              <li>Supabase 데이터베이스 연결과 등록·수정·삭제</li>
              <li>예약, 고객, 주문, 재고 관리와 현황판 만들기</li>
              <li>Google Analytics로 방문 경로 분석, SEO·GEO 심화</li>
            </ul>
            <p><b>실습 예시</b> 예약 가능 시간을 조회하는 공방 사이트와 예약을 승인하는 관리자 화면</p>
            <div className="course-links"><Link href="/guide#advanced">중급 학습 순서 →</Link><Link href="/resources#api-lab">API 실습 체험 →</Link><a href={daangnUrl} target="_blank" rel="noreferrer">당근에서 중급반 신청 ↗</a></div>
          </article>
        </div>
        <p className="path-note"><Link className="text-link" href="/setup">수업 준비하기 →</Link> · <a className="text-link" href="/ai-together-2027.pdf" download>교육과정 소개서 PDF ↓</a></p>
        <p className="path-note">직접 만들며 배우는 수업입니다. 작업 범위와 숙련도에 따라 여러 회차가 필요할 수 있습니다. AI 도구, 도메인, 서버 등 유료 서비스는 사용 전에 비용을 확인합니다.</p>
      </section>

      <SearchLesson />
      <Costs />

      <div className="course-panel">
        <section className="course-compare" id="lesson-guide" aria-labelledby="compare-title">
          <div className="market-heading">
            <div>
              <p>2027년 · 실습 중심 교육</p>
              <h2 id="compare-title">교육 일정 및 수강료</h2>
              <span>{lessonFormats}</span>
            </div>
            <Link href="/#location">교육 장소 보기 ↓</Link>
          </div>
          <div className="compare-grid">
            {timetable.map(({ day, classes }) => (
              <article key={day} className="day-card">
                <div className="compare-card-heading"><span><StudioIcon name="calendar" /> 매주</span><h3>{day}</h3></div>
                <dl>
                  {classes.map(({ level, time }) => (
                    <div key={time}>
                      <dt><span className={level === "초급" ? "basic-level" : "mid-level"}>{level}</span></dt>
                      <dd>{time}<small>{level === "초급" ? "4명 내외 그룹 교육" : "별도 1:1 교습"}</small></dd>
                    </div>
                  ))}
                </dl>
                <a href={daangnUrl} target="_blank" rel="noreferrer">{day} 수업 신청 ↗</a>
              </article>
            ))}
          </div>
          <div className="lesson-facts">
            <strong>수강료 1회 {tuition} · 2시간</strong>
            <span>개인 노트북 필수 · 충전기 지참</span>
            <Link href="/payment">수강료 안내 →</Link>
          </div>
        </section>
      </div>

      <section className="how-section" aria-labelledby="how-title"><div className="market-heading centered light"><div><p>참여 방법</p><h2 id="how-title">처음이어도 3단계면 충분해요</h2></div></div><ol>{steps.map((step) => <li key={step.number}><StudioIcon name={step.icon} /><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol><Link className="button button-light" href="/guide">처음 오신 분 안내 →</Link></section>

      <div id="participant-works">
        {cohorts.map((cohort) => (
          <section className="showcase-section cohort-section" aria-labelledby={cohort.id} key={cohort.id}>
            <nav className="cohort-nav" aria-label={cohort.label + "에서 다른 기수로 이동"}>
              {cohorts.map((item) => (
                <a key={item.id} href={"#" + item.id} aria-current={item.id === cohort.id ? "location" : undefined}>
                  {item.label} <span>{item.projects.length}개</span>
                </a>
              ))}
            </nav>
            <div className="market-heading">
              <div>
                <h2 id={cohort.id}>{cohort.title}</h2>
                <span>{cohort.description}</span>
              </div>
            </div>
            <div className="showcase-grid cohort-grid">
              {cohort.projects.map((project) => (
                <a href={project.href} target="_blank" rel="noopener noreferrer" key={project.href} aria-label={`${cohort.label} ${project.title} · ${cohort.status} · 작품 사이트 보기 (새 창)`}>
                  <div className="showcase-preview">
                    <Image
                      src={`/images/cohorts/${new URL(project.href).hostname}.jpg`}
                      alt=""
                      fill
                      sizes="(max-width: 600px) 92vw, (max-width: 900px) 45vw, (max-width: 1370px) 30vw, 404px"
                    />
                  </div>
                  <div className="cohort-meta">
                    <span>{project.category}</span>
                    <span className="project-status">{cohort.status}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <strong>작품 사이트 보기 ↗</strong>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>

      <ShowcaseGallery />

      <Instructor />

      {reviews.length > 0 ? <section className="home-reviews trust-reviews" aria-labelledby="home-reviews-title"><div className="market-heading"><div><p>REAL REVIEWS</p><h2 id="home-reviews-title">참여자가 직접 들려준 이야기</h2><span>공개에 동의한 실제 참여 후기만 소개합니다.</span></div><Link href="/reviews">전체 후기 보기 →</Link></div><div className="home-review-grid">{reviews.map((review)=><article key={review.id}>{review.result_image_url?<div className="home-review-image" role="img" aria-label={`${review.nickname}님의 결과물`} style={{backgroundImage:`url(${review.result_image_url})`}}/>:<span className="home-review-quote" aria-hidden="true">“</span>}<div><small>{review.ait_meetings?.title??"AI Together 모임"}</small><p>{review.content}</p><strong>{review.nickname}</strong></div></article>)}</div></section>:null}

      <FAQ />

      <section id="location" className="visit-section" aria-labelledby="visit-title">
        <div>
          <p><StudioIcon name="pin" /> 교육 장소 및 교통 안내</p>
          <h2 id="visit-title">{venue.name}</h2>
          <ul>
            <li><strong>주소</strong><span>{venue.address}</span></li>
            <li><strong>위치</strong><span>{venue.landmark}</span></li>
            <li><strong>지하철</strong><span>{venue.transit}</span></li>
            <li><strong>주차</strong><span>{venue.parking} <Link className="text-link" href="/contact#parking">차량 제한 확인 →</Link></span></li>
            <li><strong>와이파이</strong><span>UBK 5G · <Link className="text-link" href="/contact#wifi">비밀번호 사진 보기 →</Link></span></li>
            <li><strong>준비물</strong><span>개인 노트북 필수 · 충전기 · 가게 소개와 상품 사진</span></li>
          </ul>
          <div className="venue-links">
            <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">카카오맵 보기 ↗</a>
            <Link className="text-link" href="/contact">교육 문의 및 이용 안내 →</Link>
          </div>
        </div>
        <a className="visit-menu" href={venue.website} target="_blank" rel="noreferrer">
          <figure>
            <Image src="/images/btm-classroom.webp" alt="BTM 빌딩 8층 강의실의 노트북과 빔프로젝터" width={1600} height={1200} sizes="(max-width: 900px) 94vw, 44vw" />
            <figcaption><strong>BTM 빌딩 안내 홈페이지 ↗</strong><span>8층 실습 공간 · 빔프로젝터와 와이파이 이용 가능</span></figcaption>
          </figure>
        </a>
      </section>
      <section className="final-cta" aria-labelledby="final-cta-title"><p>수업 예약</p><h2 id="final-cta-title">어떤 기능을<br />만들고 싶으세요?</h2><span>당근 모임에 희망 과정과 날짜, 시간, 만들고 싶은 내용을 알려주세요. 신청 가능 여부와 일정 변경도 당근에서 확인하세요.</span><div><a href={daangnUrl} target="_blank" rel="noreferrer">당근에서 수업 신청 ↗</a></div></section>
    </main>
    <div className="mobile-apply-bar"><div><small>{lessonSchedule}</small><strong>1회 {tuition} · 2시간</strong></div><a href={daangnUrl} target="_blank" rel="noreferrer">당근에서 신청 ↗</a></div>
    <footer className="site-footer"><div><Link className="brand footer-brand" href="/" aria-label="AI Together 홈"><span className="brand-mark">AI</span><span>Together</span></Link><p>AI로 배우는 홈페이지 제작과 업무 시스템 구축</p></div><nav aria-label="하단 메뉴"><Link href="/meetings">지난 모임</Link><Link href="/guide">처음 오셨나요?</Link><Link href="/reviews">후기</Link><Link href="/contact">문의</Link><Link href="/resources">참고자료</Link></nav><small>© 2026 AI Together</small></footer>
  </>;
}
