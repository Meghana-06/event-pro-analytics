
import { events } from '../data/mock'
import { Table } from '../components/Table'

export default function Events(){
  return (
    <div className="space-y-4">
      <div className="card flex items-center justify-between">
        <div className="font-semibold">All Events</div>
        <a className="btn" href="https://github.com/new" target="_blank" rel="noreferrer">Push to GitHub</a>
      </div>
      <Table>
        <thead>
          <tr className="text-left text-gray-500">
            <th className="p-3">Event</th>
            <th className="p-3">Date</th>
            <th className="p-3">Attendees</th>
            <th className="p-3">Revenue</th>
            <th className="p-3">Channel</th>
          </tr>
        </thead>
        <tbody>
          {events.map(e => (
            <tr key={e.id} className="border-t">
              <td className="p-3">{e.name}</td>
              <td className="p-3">{new Date(e.date).toLocaleDateString()}</td>
              <td className="p-3">{e.attendees}</td>
              <td className="p-3">₹{e.revenue.toLocaleString()}</td>
              <td className="p-3"><span className="chip">{e.channel}</span></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  )
}
