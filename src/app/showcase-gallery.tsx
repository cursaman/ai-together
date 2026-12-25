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
  const matches = category === "전체" ? sites : sites.filter(site => site.category === category);
  const visible = matches.slice(0, limit);

  return (
    <section id="examples" className="showcase-section conversion-showcase" aria-labelledby="showcase-title">
      <div className="market-heading">
        <div>
          <h2 id="showcase-title">제작할 때 참고할 수 있는 예시</h2>
          <span>관심 분야를 고르고 실제 사이트에서 화면 구성과 기능을 살펴보세요.</span>
        </div>
        <Link href="/resources">제작 참고자료 보기 →</Link>
      </div>
      <div className="example-filters" role="group" aria-label="제작 예시 분야">
        {categories.map(name => (
          <button key={name} type="button" aria-pressed={category === name}
            onClick={() => { setCategory(name); setLimit(batch); }}>
            {name} <span>{name === "전체" ? sites.length : sites.filter(site => site.category === name).length}</span>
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
              <div className="showcase-top"><small>{site.type}</small><strong>{site.image ? "사이트 보기" : "로그인 필요"} ↗</strong></div>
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
        {category} {matches.length}개 중 {visible.length}개 표시
      </div>
      {limit < matches.length && (
        <button type="button" className="example-more" onClick={() => setLimit(limit + batch)}>
          예시 {Math.min(batch, matches.length - limit)}개 더 보기 ＋
        </button>
      )}
    </section>
  );
}
