"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function SectionLink({ section, className, onClick }: {
  section: "participant-works" | "examples" | "courses";
  className?: string;
  onClick?: () => void;
}) {
  // Native fragment navigation also works when reselecting the current section.
  return <a href={`/#${section}`} className={className} onClick={onClick}>
    {section === "courses" ? "교육과정" : section === "examples" ? "제작 예시" : "참여자 작품"}
  </a>;
}

const navigation = [
  { href: "/guide", label: "수강 안내" },
  { href: "/reviews", label: "후기" },
  { href: "/contact", label: "장소·문의" },
  { href: "/resources", label: "참고자료" },
];

function isCurrentPath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => menu.current?.removeAttribute("open");

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" href="/" aria-label="AI Together 홈">
          <span className="brand-mark">AI</span><span>Together</span>
        </Link>
        <nav className="desktop-nav" aria-label="주요 메뉴">
          <SectionLink section="courses" />
          <SectionLink section="participant-works" />
          <SectionLink section="examples" />
          {navigation.map((item) => <Link href={item.href} aria-current={isCurrentPath(pathname,item.href)?"page":undefined} key={item.href}>{item.label}</Link>)}
        </nav>
        <Link className="nav-cta" href="/#lesson-guide">시간표·수강료</Link>
        <SectionLink section="participant-works" className="mobile-works" onClick={closeMenu} />
        <details className="mobile-menu" ref={menu}>
          <summary aria-label="메뉴 열기"><span aria-hidden="true"/><span aria-hidden="true"/><span aria-hidden="true"/></summary>
          <nav aria-label="모바일 메뉴">
            <SectionLink section="courses" onClick={closeMenu} />
            <SectionLink section="participant-works" onClick={closeMenu} />
            <SectionLink section="examples" onClick={closeMenu} />
            {navigation.map((item) => <Link onNavigate={closeMenu} href={item.href} aria-current={isCurrentPath(pathname,item.href)?"page":undefined} key={item.href}>{item.label}</Link>)}
            <Link onNavigate={closeMenu} className="mobile-menu-cta" href="/#lesson-guide">시간표·수강료 →</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
