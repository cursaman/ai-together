import ShowcaseGallery from "./showcase-gallery";
import { daangnUrl, lessonFormats, lessonSchedule, timetable, tuition, venue, mapUrl } from "@/lib/lesson-info";
import Image from "next/image";
import Link from "next/link";
import HeroSwiper from "./hero-swiper";
import ResourceBar from "./resource-bar";
import SiteHeader from "./site-header";
import { getPublishedReviews } from "@/lib/reviews";

const steps = [
  { number: "01", title: "배울 내용 고르기", text: "블로그·사진·홈페이지 중 필요한 작업을 골라요." },
  { number: "02", title: "당근에서 신청", text: "원하는 날짜와 시간을 당근 모임에서 확인하고 신청해요." },
  { number: "03", title: "직접 완성", text: "가게 소개와 사진을 가져와 블로그 글과 홈페이지를 만들어요." },
];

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
    <ResourceBar />
    <SiteHeader />
    <main id="main-content" className="home-editorial">
      <section className="market-hero conversion-hero" aria-labelledby="hero-title">
        <div className="market-hero-copy">
          <p>소상공인·개인사업자를 위한 AI 실습 교육</p>
          <h1 id="hero-title">내 가게를 알리는<br />블로그와 홈페이지</h1>
          <span>가게 소개 글과 상품 사진부터 홈페이지 제작·공개까지, 내 사업에 필요한 홍보 자료를 함께 만듭니다.</span>
          <strong className="hero-beginner"><a href="#lesson-guide">{lessonSchedule} · 시간표 보기 ↓</a></strong>
          <div className="hero-choice-card">
            <a href={daangnUrl} target="_blank" rel="noreferrer">당근에서 예약 가능 시간 확인하기 ↗</a>
          </div>
        </div>
        <div className="hero-media">
          <HeroSwiper />
        </div>
      </section>

      <section className="proof-strip" aria-label="모임 핵심 정보"><span><b>초급 그룹 · 중급 1:1</b>실습 중심 교육</span><span><b>1회 {tuition}</b>수업당 2시간</span><span><b>개인 노트북 필수</b>충전기 지참</span><span><b><a href="#location">{venue.name} ↓</a></b>사직역 도보 약 10분</span></section>

      <section className="story-section conversion-story" aria-labelledby="story-title"><div><p>교육 소개</p><h2 id="story-title">배운 내용을 바로,<br />내 가게 홍보에.</h2><p>가게 소개와 상품·서비스 사진을 가져오세요. 고객이 궁금해하는 내용을 블로그 글로 쓰고, 서비스·위치·문의 방법이 담긴 홈페이지를 직접 만듭니다. 완성 후에도 내용을 수정하고 운영하는 방법을 함께 익힙니다.</p><Link className="button button-primary" href="/reviews">모임 참여 후기 보기 →</Link></div><div className="story-images">
        <picture>
          <source media="(prefers-reduced-motion: no-preference)" srcSet="/images/sunlight-loop-web.gif" type="image/gif" />
          <Image
            src="/images/sunlight-loop-still.jpg"
            alt="따뜻한 햇살 속에서 올려다보는 안경 쓴 캐릭터 일러스트"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
            style={{ objectPosition: "center 32%" }}
          />
        </picture>
      </div></section>
      {reviews.length > 0 ? <section className="home-reviews trust-reviews" aria-labelledby="home-reviews-title"><div className="market-heading"><div><p>REAL REVIEWS</p><h2 id="home-reviews-title">참여자가 직접 들려준 이야기</h2><span>공개에 동의한 실제 참여 후기만 소개합니다.</span></div><Link href="/reviews">전체 후기 보기 →</Link></div><div className="home-review-grid">{reviews.map((review)=><article key={review.id}>{review.result_image_url?<div className="home-review-image" role="img" aria-label={`${review.nickname}님의 결과물`} style={{backgroundImage:`url(${review.result_image_url})`}}/>:<span className="home-review-quote" aria-hidden="true">“</span>}<div><small>{review.ait_meetings?.title??"AI Together 모임"}</small><p>{review.content}</p><strong>{review.nickname}</strong></div></article>)}</div></section>:null}

      <div className="course-panel">
        <section className="course-compare" id="lesson-guide" aria-labelledby="compare-title">
          <div className="market-heading">
            <div>
              <p>2027년 · 실습 중심 교육</p>
              <h2 id="compare-title">교육 일정 및 수강료</h2>
              <span>매주 수요일과 토요일에 수업을 엽니다. {lessonFormats}</span>
            </div>
            <Link href="/#location">교육 장소 보기 ↓</Link>
          </div>
          <div className="compare-grid">
            {timetable.map(({ day, classes }) => (
              <article key={day} className="day-card">
                <div className="compare-card-heading"><span>매주</span><h3>{day}</h3></div>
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

      <section className="how-section" aria-labelledby="how-title"><div className="market-heading centered light"><div><p>참여 방법</p><h2 id="how-title">처음이어도 3단계면 충분해요</h2></div></div><ol>{steps.map((step) => <li key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol><Link className="button button-light" href="/guide">처음 오신 분 안내 →</Link></section>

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

      <section id="location" className="visit-section" aria-labelledby="visit-title">
        <div>
          <p>교육 장소 및 교통 안내</p>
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
      <section className="final-cta" aria-labelledby="final-cta-title"><p>수업 예약</p><h2 id="final-cta-title">내 가게 홍보,<br />직접 시작해볼까요?</h2><span>블로그 글 한 편부터 홈페이지까지, 지금 필요한 작업부터 시작하세요. 필요한 경험과 준비 사항은 참여 전에 안내합니다.</span><div><a href={daangnUrl} target="_blank" rel="noreferrer">당근에서 수업 신청 ↗</a></div></section>
    </main>
    <div className="mobile-apply-bar"><div><small>{lessonSchedule}</small><strong>1회 {tuition} · 2시간</strong></div><a href={daangnUrl} target="_blank" rel="noreferrer">당근에서 신청 ↗</a></div>
    <footer className="site-footer"><div><Link className="brand footer-brand" href="/" aria-label="AI Together 홈"><span className="brand-mark">AI</span><span>Together</span></Link><p>내 가게의 블로그·홈페이지를 AI로 함께 만드는 모임</p></div><nav aria-label="하단 메뉴"><Link href="/meetings">지난 모임</Link><Link href="/guide">처음 오셨나요?</Link><Link href="/reviews">후기</Link><Link href="/contact">문의</Link><Link href="/resources">참고자료</Link></nav><small>© 2026 AI Together</small></footer>
  </>;
}
