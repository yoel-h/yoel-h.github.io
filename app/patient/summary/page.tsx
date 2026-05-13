"use client";
import jsPDF from "jspdf";
export default function SummaryPage(){const mk=()=>{const d=new jsPDF();d.text("Visit Summary: Pattern detected. Discuss with your clinician.",10,10);d.save("visit-summary.pdf")}; return <div className='card'><h2 className='text-xl font-semibold'>Visit Summary Generator</h2><button onClick={mk} className='mt-3 px-3 py-2 rounded bg-sky-600 text-white'>Export PDF</button></div>}
