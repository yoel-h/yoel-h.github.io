export type Reading = { timestamp: Date; glucose: number; mealTag?: string | null };
export function detectPatterns(readings: Reading[]) {
  const out: { type: string; message: string }[] = [];
  const overnightLows = readings.filter(r => r.timestamp.getHours() < 6 && r.glucose < 70).length;
  if (overnightLows >= 2) out.push({ type: "overnight_lows", message: "Pattern detected: overnight lows. Discuss with your clinician." });
  const morningHighs = readings.filter(r => r.timestamp.getHours() >= 6 && r.timestamp.getHours() < 10 && r.glucose > 180).length;
  if (morningHighs >= 3) out.push({ type: "morning_highs", message: "Pattern detected: repeated morning highs. Discuss with your clinician." });
  const values = readings.map(r=>r.glucose); const mean = values.reduce((a,b)=>a+b,0)/(values.length||1); const sd = Math.sqrt(values.reduce((a,v)=>a+(v-mean)**2,0)/(values.length||1));
  if (sd > 50) out.push({ type: "variability", message: "Pattern detected: high glucose variability. Discuss with your clinician." });
  const sorted=[...readings].sort((a,b)=>a.timestamp.getTime()-b.timestamp.getTime());
  if (sorted.some((r,i)=>i>0 && (r.timestamp.getTime()-sorted[i-1].timestamp.getTime())>6*60*60*1000)) out.push({ type:"data_gap", message:"Pattern detected: missing data gaps. Discuss with your clinician."});
  if (readings.some(r=>r.mealTag) && readings.filter(r=>r.glucose>200 && !!r.mealTag).length>=2) out.push({type:"post_meal_spike",message:"Pattern detected: post-meal spikes. Discuss with your clinician."});
  return out;
}
