export const daangnUrl = "https://www.daangn.com/kr/group/%EB%B6%80%EC%82%B0-%EC%82%AC%EC%A7%81%EB%8F%99-%EB%B0%94%EC%9D%B4%EB%B8%8C%EC%BD%94%EB%94%A9-%EB%AA%A8%EC%9E%84-vxbz4quk5ntg/";
export const lessonSchedule = "2027년 매주 수·토요일";
export const tuition = "15,000원";
export const lessonFormats = "초급은 4명 내외의 그룹으로 홈페이지를 만들고, 중급은 1:1로 외부 API를 연결한 사이트와 관리자·업무 시스템을 만듭니다.";
const afternoon = [
  { level: "초급", time: "오후 3시~5시" },
  { level: "중급", time: "오후 5시~7시" },
];
export const timetable = [
  { day: "수요일", classes: [
    { level: "초급", time: "오전 10시~낮 12시" },
    { level: "중급", time: "오후 1시~3시" },
    ...afternoon,
  ] },
  { day: "토요일", classes: afternoon },
];

export const venue = {
  name: "BTM 빌딩 8층",
  address: "부산광역시 동래구 여고로51번길 12",
  landmark: "여명중학교 인근 · 쌍용더플래티넘 사직아시아드아파트 정문 앞",
  transit: "지하철 사직역에서 도보 약 10분",
  parking: "타워형 기계식 주차장 (셀프 주차)",
  website: "https://btm-web-blue.vercel.app/",
};
export const mapUrl = "https://map.kakao.com/link/search/" + encodeURIComponent(venue.address);

const phone = "010-2869-7095";
export const instructor = {
  name: "이종춘",
  experience: "IT 실무 20년 이상 · 고객지원 10,000회",
  summary: "공공기관과 금융기관에서 쓰는 출력 양식을 개발하고 운영 중 발생한 장애에 대응했습니다. 고객이 어떤 순서로 일하고 어디에서 어려움을 겪는지 파악하는 것이 제 일의 출발점이었습니다.",
  phone,
  tel: "tel:" + phone.replaceAll("-", ""),
  profile: "https://www.cursamanworks.kr/#about",
};
