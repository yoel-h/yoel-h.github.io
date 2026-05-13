import { NextRequest, NextResponse } from "next/server";
export async function POST(req: NextRequest){
  const { patientName, insights } = await req.json();
  return NextResponse.json({ summary: `Visit summary for ${patientName}: ${insights?.join?.("; ") || "Pattern detected."} Discuss with your clinician.` });
}
