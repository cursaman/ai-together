import Link from "next/link";

export default function ResourceBar() {
  return (
    <aside className="resource-bar" aria-label="AI 및 홈페이지 교육 안내">
      <span>부산 동래 · AI 홈페이지 실습 교육</span>
      <a href="https://aiterminology-rho.vercel.app/" target="_blank" rel="noreferrer">AI 기초 ↗</a>
      <a href="https://autosites-jd3d.vercel.app/" target="_blank" rel="noreferrer">홈페이지 기초 ↗</a>
      <Link href="/resources">참고자료 →</Link>
    </aside>
  );
}
