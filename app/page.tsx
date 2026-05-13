import Link from "next/link";
import { DISCLAIMER } from "@/lib/constants";
export default function Home() { return <div className="space-y-4"><h2 className="text-3xl font-bold">Care coordination for diabetes visits</h2><p>{DISCLAIMER}</p><p>This non-dosing MVP organizes glucose data, detects non-dosing patterns, and supports clinician conversations.</p><div className="flex gap-3"><Link className="card" href="/login">Login</Link><Link className="card" href="/signup">Sign up</Link></div></div>; }
