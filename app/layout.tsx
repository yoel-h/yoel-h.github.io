import "./globals.css";
import { DISCLAIMER } from "@/lib/constants";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><header className="p-4 border-b bg-white"><h1 className="font-semibold">DuoDex CareBoard</h1><p className="text-sm text-slate-600">{DISCLAIMER}</p></header><main className="p-4 max-w-6xl mx-auto">{children}</main></body></html>;
}
