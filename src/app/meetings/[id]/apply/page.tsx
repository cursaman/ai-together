import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "수강 신청 | AI Together" };

export default function ApplyPage() {
  redirect("/#lesson-guide");
}
