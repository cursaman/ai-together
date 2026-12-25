import type { Metadata } from "next";
import { instructor, venue } from "./lesson-info";

export const origin = "https://ai-together-mu.vercel.app";
export const pages = {
  "/": ["부산 AI 홈페이지 제작·업무 시스템 교육 | AI Together", "부산 동래구에서 소상공인과 함께하는 AI 실습 교육. 2027년 매주 수·토요일에 홈페이지 제작과 검색 등록, API 연동과 관리자 기능을 배웁니다."],
  "/guide": ["초급·중급 교육과정과 신청 방법 | AI Together", "초급 4명 내외 그룹 수업과 중급 1:1 교습을 비교하고 도메인·검색 등록부터 API 연동까지 단계별 학습 순서를 확인하세요."],
  "/setup": ["수업 준비물과 프로그램 설치 | AI Together", "개인 노트북과 충전기, Windows·Mac 설치 방법, 과정별 자료와 계정 준비를 체크리스트로 확인하세요."],
  "/resources": ["홈페이지 제작 실습 자료실 | AI Together", "업종별 AI 요청 예문, API 연동 체험, 배포 점검표와 백업·복구 실습 자료입니다."],
  "/contact": ["부산 동래 교육장 위치와 문의 | AI Together", "사직역에서 도보 약 10분 거리인 BTM 빌딩 8층의 위치와 교통편, 주차 제한, 교육 문의 방법을 안내합니다."],
  "/reviews": ["홈페이지 제작 실습 참여 후기 | AI Together", "참여자가 공개에 동의한 AI 실습 수업 후기와 제작 경험을 소개합니다."],
  "/meetings": ["지난 모임과 실습 기록 | AI Together", "블로그, 홍보 이미지, 홈페이지 제작 등 소상공인과 진행한 지난 실습 모임을 주제별로 살펴보세요."],
};

export function pageMeta(path: keyof typeof pages): Metadata {
  const [title, description] = pages[path];
  return shareMeta(path, title, description);
}

export function shareMeta(path: string, title: string, description: string): Metadata {
  const url = new URL(path, origin).href;
  const image = origin + "/images/ai-together-share.jpg";
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: "website", siteName: "AI Together", locale: "ko_KR", title, description, url,
      images: [{ url: image, width: 1200, height: 630, alt: "AI Together 부산 홈페이지 제작 실습 교육" }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const provider = { "@id": origin + "/#organization" };
const teacher = { "@id": origin + "/#instructor" };
export const education = {
  "@context": "https://schema.org",
  "@graph": [
    { ...provider, "@type": "EducationalOrganization", name: "AI Together", url: origin,
      location: { "@type": "Place", name: venue.name, address: venue.address } },
    { ...teacher, "@type": "Person", name: instructor.name, jobTitle: "강사", description: [instructor.experience, instructor.summary].join(". "), url: instructor.profile },
    ...[["basic", "홈페이지 제작과 검색 등록", "4명 내외 그룹으로 홈페이지를 제작하고 도메인 연결과 검색 등록을 실습합니다."],
        ["advanced", "API 연동과 관리자·업무 시스템", "1:1로 외부 API를 연결하고 예약 및 주문 관리 기능을 구현합니다."]]
      .map(([id, name, description]) => ({
        "@type": "Course", url: origin + "/guide#" + id, name, description, provider,
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "onsite", instructor: teacher, location: venue.address },
      })),
  ],
};
