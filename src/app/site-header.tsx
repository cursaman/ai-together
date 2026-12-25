"use client";

import { useRef } from "react";
import StudioIcon from "./studio-icon";
import Link from "next/link";
import { usePathname } from "next/navigation";

const sectionIcons = { courses: "book", "participant-works": "gallery", examples: "web", instructor: "cap" } as const;

const labels = {
  courses: "교육과정",
  "participant-works": "참여자 작품",
  examples: "제작 예시",
  instructor: "강사 소개",
};

function SectionLink({ section, className, onClick }: {
  section: keyof typeof labels;
  className?: string;
  onClick?: () => void;
}) {
  // Native fragment navigation also works when reselecting the current section.
  return <a href={`/#${section}`} className={className} onClick={onClick}>
    {onClick && <StudioIcon name={sectionIcons[section]} />}{labels[section]}
  </a>;
}

const navigation = [
  { href: "/guide", icon: "book", label: "수강 안내" },
  { href: "/reviews", icon: "star", label: "후기" },
  { href: "/contact", icon: "pin", label: "장소·문의" },
  { href: "/setup", icon: "laptop", label: "수업 준비" },
] as const;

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
          <SectionLink section="instructor" />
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
            <SectionLink section="instructor" onClick={closeMenu} />
            {navigation.map((item) => <Link onNavigate={closeMenu} href={item.href} aria-current={isCurrentPath(pathname,item.href)?"page":undefined} key={item.href}><StudioIcon name={item.icon} />{item.label}</Link>)}
            <Link onNavigate={closeMenu} className="mobile-menu-cta" href="/#lesson-guide"><StudioIcon name="calendar" />시간표·수강료 →</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
