import { NextResponse } from "next/server";

export async function POST() {
  // Mock ATS score 50-90 and basic hints
  const score = Math.floor(50 + Math.random() * 40);
  const hints = [
    "Add measurable achievements (numbers).",
    "Use strong action verbs in experience.",
    "Include relevant keywords from the job description.",
  ];
  return NextResponse.json({ score, hints });
}
