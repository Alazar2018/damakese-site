export const roomMarks = [
  "M6 7h12v12H6zM6 11h12M10 7V5M14 7V5",
  "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  "M8 11a4 4 0 1 1 8 0v3a4 4 0 1 1-8 0zm4 7v3M8 21h8",
  "M5 19h14M8 19V9l4-4 4 4v10",
];

export const valueMarks = [
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8.5 12.2l2.2 2.3 4.8-5",
  "M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11c.6.7 1 1.5 1 2.2h4c0-.7.4-1.5 1-2.2A6 6 0 0 0 12 3z",
  "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  "M4 12a8 8 0 0 1 13.4-5.9M20 4v5h-5M20 12a8 8 0 0 1-13.4 5.9M4 20v-5h5",
  "M8 4h8a2 2 0 0 1 2 2v14l-3-2-3 2-3-2-3 2V6a2 2 0 0 1 2-2zM9 11l2 2 4-4",
];

export function BrandMark({
  d,
  tone = "lime",
  large = false,
  delay = 0,
}: {
  d: string;
  tone?: "lime" | "paper";
  large?: boolean;
  delay?: number;
}) {
  return (
    <span
      className={`icon-avatar ${tone === "lime" ? "icon-avatar-lime" : ""} ${large ? "icon-avatar-lg" : ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <svg viewBox="0 0 24 24" className={large ? "h-7 w-7" : "h-5 w-5"} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="icon-draw" style={{ animationDelay: `${delay}ms` }} d={d} />
      </svg>
    </span>
  );
}

export function RoomMarks() {
  return (
    <ul className="mt-8 flex gap-3" aria-hidden>
      {roomMarks.map((d, index) => (
        <li key={d}>
          <BrandMark d={d} delay={index * 140} />
        </li>
      ))}
    </ul>
  );
}
