"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import sites from "./showcases.json";

const categories = ["전체", ...new Set(sites.map(site => site.category))];
const batch = 6;

export default function ShowcaseGallery() {
  const [category, setCategory] = useState("전체");
  const [limit, setLimit] = useState(batch);
  const [level, setLevel] = useState("전체");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const filtered = sites.filter(site =>
    (level === "전체" || site.level === level) &&
    [site.title, site.type, site.description, site.category].some(value => value.toLowerCase().includes(search))
  );
  const matches = category === "전체" ? filtered : filtered.filter(site => site.category === category);
  function resetFilters() {
    setLevel("전체");
    setQuery("");
    setCategory("전체");
    setLimit(batch);
  }
  const visible = matches.slice(0, limit);

  return (
    <section id="examples" className="showcase-section conversion-showcase" aria-labelledby="showcase-title">
      <div className="market-heading">
        <div>
          <h2 id="showcase-title">제작할 때 참고할 수 있는 예시</h2>
          <span>초급은 화면 구성과 콘텐츠를, 중급은 검색·저장·관리 기능을 중심으로 살펴보세요.</span>
        </div>
        <Link href="/resources">제작 참고자료 보기 →</Link>
      </div>
      <div className="example-tools">
        <div role="group" aria-label="추천 과정">
          {["전체", "초급", "중급"].map(item => (
            <button type="button" key={item} aria-pressed={level === item}
              onClick={() => { setLevel(item); setCategory("전체"); setLimit(batch); }}>
              {item === "전체" ? "모든 과정" : item}
            </button>
          ))}
        </div>
        <input type="search" placeholder="사이트 이름이나 기능 검색" aria-label="제작 예시 검색" value={query}
          onChange={event => { setQuery(event.target.value); setCategory("전체"); setLimit(batch); }} />
      </div>
      <div className="example-filters" role="group" aria-label="제작 예시 분야">
        {categories.map(name => (
          <button key={name} type="button" aria-pressed={category === name}
            onClick={() => { setCategory(name); setLimit(batch); }}>
            {name} <span>{name === "전체" ? filtered.length : filtered.filter(site => site.category === name).length}</span>
          </button>
        ))}
      </div>
      <div className="showcase-grid">
        {visible.map(site => (
          <article key={site.href}>
            <a href={site.href} target="_blank" rel="noopener noreferrer">
              <div className="showcase-preview">
                {site.image ? <Image src={site.image} alt="" fill unoptimized={site.image.endsWith(".webp")}
                  sizes="(max-width: 600px) 95vw, (max-width: 900px) 45vw, 410px" /> : (
                  <div className="restricted-preview"><b>{site.title}</b><span>Vercel 접근 권한 필요</span></div>
                )}
              </div>
              <div className="showcase-top"><small>{site.level} · {site.type}</small><strong>{site.image ? "사이트 보기" : "로그인 필요"} ↗</strong></div>
              <h3>{site.title}</h3>
              <p>{site.description}</p>
            </a>
            {site.versions && <div className="example-versions">
              {site.versions.map((href, i) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                  aria-label={site.title + " 다른 버전 " + (i + 1)}>다른 버전 {i + 1} ↗</a>
              ))}
            </div>}
          </article>
        ))}
      </div>
      <div className="example-progress" aria-live="polite">
        {matches.length ? <>{category} {matches.length}개 중 {visible.length}개 표시</> : <>조건에 맞는 예시가 없습니다. <button className="example-more" type="button" onClick={resetFilters}>전체 예시 보기</button></>}
      </div>
      {limit < matches.length && (
        <button type="button" className="example-more" onClick={() => setLimit(limit + batch)}>
          예시 {Math.min(batch, matches.length - limit)}개 더 보기 ＋
        </button>
      )}
    </section>
  );
}
