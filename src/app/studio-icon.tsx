const paths = {
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20 M12 2c-5 4-5 16 0 20 5-4 5-16 0-20",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6",
  sparkle: "M10 3q1 8 8 10-7 1-8 9-1-8-8-9 7-2 8-10 M19 2v6m-3-3h6",
  chart: "M3 3v18h18 M8 16v-5m5 5V5m5 11V9",
  group: "M15 20v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0 M16 4a3.5 3.5 0 0 1 0 7 M17 14q5 0 5 6",
  wallet: "M20 8V4H5a2 2 0 0 0 0 4h16v12H5a2 2 0 0 1-2-2V6 M21 12h-5v4h5",
  laptop: "M4 17V5h16v12 M2 17h20l-2 3H4z M10 11l2 2 4-5",
  pin: "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  calendar: "M3 5h18v16H3z M7 3v4m10-4v4M3 10h18 M9 15l2 2 4-4",
  chat: "M4 18a9 9 0 1 1 5 3l-6 1z M8 10h8m-8 4h5",
  book: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
  star: "M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z",
  gallery: "M3 3h18v18H3z M3 17l6-6 5 5 3-3 4 4 M17 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",
  web: "M2 4h20v16H2z M2 9h20 M6 6.5h.1m3 0h.1 M7 13h10m-10 3h6",
  cap: "M2 9l10-5 10 5-10 5z M6 11v6q6 4 12 0v-6 M22 9v7",
};

export default function StudioIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="studio-icon" width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
