// Fictional workshop data only. This exercise never reads real bookings.
export function GET(request: Request) {
  const day = new URL(request.url).searchParams.get("day");
  if (day !== "wed" && day !== "sat") {
    return Response.json({ message: "요일은 wed 또는 sat로 입력하세요." }, { status: 400 });
  }
  return Response.json({ day, slots: day === "wed" ? ["11:00", "14:00", "16:00"] : [] });
}
