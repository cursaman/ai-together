import Image from "next/image";
import StudioIcon from "./studio-icon";
import styles from "./search-lesson.module.css";

const registrars = [
  ["가비아", "https://domain.gabia.com/"],
  ["호스팅케이알", "https://www.hosting.kr/"],
  ["카페24", "https://hosting.cafe24.com/?controller=new_domain_search"],
];

const lessons = [
  { icon: "globe", title: "도메인 연결", text: "내 가게 주소를 Vercel에 추가하고 DNS 설정을 확인해요." },
  { icon: "search", title: "검색엔진 최적화(SEO)", text: "가게 이름과 지역, 대표 상품이 드러나도록 페이지 제목과 설명을 써요." },
  { icon: "sparkle", title: "생성형 AI 검색 최적화(GEO)", text: "‘당일 주문이 되나요?’ 같은 질문에 주문 마감 시간과 수령 방법까지 구체적으로 답해요." },
  { icon: "web", title: "Google Search Console", text: "사이트 소유권을 확인하고 사이트맵을 제출한 뒤 URL 검사로 색인 상태를 확인해요.", url: "https://search.google.com/search-console/about" },
  { icon: "book", title: "네이버 서치어드바이저", text: "사이트 등록과 소유 확인을 마치고 사이트맵 제출과 주요 페이지 수집 요청을 실습해요.", url: "https://searchadvisor.naver.com/" },
  { icon: "chart", title: "중급 · Google Analytics", text: "어디서 방문자가 들어왔는지 살펴보고 문의 버튼 클릭을 측정해요.", url: "https://analytics.google.com/" },
] as const;

export default function SearchLesson() {
  return (
    <section className={styles.section} id="domains" aria-labelledby="search-title">
      <div className={styles.intro}>
        <div>
          <strong>초급 · 홈페이지 공개 후 실습</strong>
          <h2 id="search-title">홈페이지 제작부터 검색 등록까지</h2>
          <h3>도메인 등록 사이트</h3>
          <p>원하는 주소에 .kr, .co.kr, .com을 붙여 검색해 보세요. 같은 주소를 기준으로 첫해 등록비와 다음 해 갱신비를 비교하세요.</p>
          <div className={styles.links}>
            {registrars.map(([name, url]) => (
              <a href={url} key={name} target="_blank" rel="noopener noreferrer">{name} ↗</a>
            ))}
          </div>
          <p>도메인 구매는 선택이며 비용은 수강료와 별도입니다. 수업 전에는 주소 후보만 준비하셔도 됩니다.</p>
        </div>
        <Image src="/images/studio/search.webp" width={960} height={640} sizes="(max-width: 800px) 90vw, 440px" alt="지구본 옆 작은 빵집을 돋보기로 찾는 일러스트" />
      </div>
      <ul>
        {lessons.map(item => (
          <li key={item.title}>
            <StudioIcon name={item.icon} />
            <h3>{"url" in item ? <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title} ↗</a> : item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
      <small>검색 등록이나 최적화가 검색 결과 노출, 상위 순위 또는 AI 답변 인용을 보장하지는 않습니다.</small>
    </section>
  );
}
