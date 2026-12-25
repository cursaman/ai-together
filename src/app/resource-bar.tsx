import Link from "next/link";

export default function ResourceBar() {
  return (
    <aside className="resource-bar" aria-label="AI 및 홈페이지 교육 안내">
      <span>부산 동래 · AI 홈페이지 실습 교육</span>
      <a href="https://aiterminology-rho.vercel.app/" target="_blank" rel="noreferrer">AI 기초 ↗</a>
      <a href="https://autosites-jd3d.vercel.app/" target="_blank" rel="noopener noreferrer"><strong>AutoSites ↗</strong></a>
      <Link href="/setup">수업 준비하기 →</Link>
      <Link href="/resources">실습 자료실 →</Link>
    </aside>
  );
}
