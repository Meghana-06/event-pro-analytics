
import { useState } from 'react'

export default function Settings(){
  const [org, setOrg] = useState('Event Pro')
  const [currency, setCurrency] = useState('INR')

  return (
    <div className="grid gap-4 max-w-xl">
      <div className="card">
        <div className="font-semibold mb-2">Organization</div>
        <label className="block text-sm text-gray-600 mb-1">Name</label>
        <input className="w-full border rounded-xl px-3 py-2" value={org} onChange={e=>setOrg(e.target.value)} />
      </div>
      <div className="card">
        <div className="font-semibold mb-2">Preferences</div>
        <label className="block text-sm text-gray-600 mb-1">Currency</label>
        <select className="w-full border rounded-xl px-3 py-2" value={currency} onChange={e=>setCurrency(e.target.value)}>
          <option value="INR">INR</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>
      </div>
    </div>
  )
}
