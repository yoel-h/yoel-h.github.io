import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { detectPatterns } from "@/lib/insightEngine";
const schema = z.array(z.object({ timestamp: z.string(), glucose: z.number(), mealTag: z.string().optional() }));
export async function POST(req: NextRequest){
  const parsed = schema.safeParse(await req.json());
  if(!parsed.success) return NextResponse.json({error:"Invalid payload"},{status:400});
  const readings = parsed.data.map(r=>({timestamp:new Date(r.timestamp),glucose:r.glucose,mealTag:r.mealTag}));
  const insights = detectPatterns(readings);
  return NextResponse.json({insights, message:"Pattern detected. Discuss with your clinician."});
}
