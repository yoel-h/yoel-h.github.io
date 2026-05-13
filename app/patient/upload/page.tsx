"use client";
import { useState } from "react";
import Papa from "papaparse";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
export default function UploadPage(){
  const [data,setData]=useState<any[]>([]);
  const parse=(f:File)=>Papa.parse(f,{header:true,complete:(r)=>setData((r.data as any[]).map(d=>({timestamp:d.timestamp,glucose:Number(d.glucose)})).filter(d=>d.timestamp&&d.glucose))});
  return <div className='space-y-4'><h2 className='text-xl font-semibold'>CGM Upload</h2><input type='file' accept='.csv' onChange={e=>e.target.files&&parse(e.target.files[0])}/><p className='text-sm text-slate-600'>CSV columns: timestamp, glucose, optional mealTag.</p><div className='card h-72'>{data.length>0&&<ResponsiveContainer width='100%' height='100%'><LineChart data={data}><XAxis dataKey='timestamp'/><YAxis/><Tooltip/><Line type='monotone' dataKey='glucose' stroke='#0284c7'/></LineChart></ResponsiveContainer>}</div></div>
}
