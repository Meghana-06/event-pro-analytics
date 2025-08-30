
import { events } from '../data/mock'

export default function Reports(){
  const csv = toCSV(events)
  return (
    <div className="space-y-4">
      <div className="card">
        <div className="font-semibold mb-2">Export</div>
        <p className="text-sm text-gray-600 mb-3">Download a CSV of all events.</p>
        <a className="btn" href={makeBlob(csv)} download={`events-${Date.now()}.csv`}>Download CSV</a>
      </div>
      <div className="card">
        <div className="font-semibold mb-2">Notes</div>
        <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
          <li>Charts are built with <code>recharts</code>.</li>
          <li>Replace <code>src/data/mock.ts</code> with your API calls.</li>
          <li>Ready for Vercel/Netlify deployment.</li>
        </ul>
      </div>
    </div>
  )
}

function toCSV(rows: any[]){
  if (!rows.length) return ""
  const headers = Object.keys(rows[0])
  const encode = (s:any) => `"${String(s).replaceAll('"','""')}"`
  return [headers.join(','), ...rows.map(r => headers.map(h => encode(r[h])).join(','))].join('\n')
}

function makeBlob(text: string){
  const b = new Blob([text], { type: 'text/csv' })
  return URL.createObjectURL(b)
}
