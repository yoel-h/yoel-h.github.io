import Link from "next/link";
export default function PatientDash(){return <div className='space-y-3'><h2 className='text-2xl font-semibold'>Patient Dashboard</h2><div className='grid md:grid-cols-3 gap-3'>{['/patient/profile','/patient/upload','/patient/patterns','/patient/tasks','/patient/summary','/consent'].map(p=><Link key={p} href={p} className='card'>{p}</Link>)}</div></div>}
