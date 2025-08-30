
import KPI from '../components/KPI'
import { kpi, events } from '../data/mock'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

const { totalEvents, totalAttendees, totalRevenue, avgRevenue } = kpi()

export default function Dashboard(){
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPI label="Total Events" value={String(totalEvents)} hint="All time" />
        <KPI label="Total Attendees" value={String(totalAttendees)} hint="Sum across events" />
        <KPI label="Total Revenue" value={`₹${(totalRevenue/1000).toFixed(1)}k`} hint="Gross ticket revenue" />
        <KPI label="Avg Revenue / Event" value={`₹${Math.round(avgRevenue)}`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card lg:col-span-2">
          <div className="font-semibold mb-4">Attendees Trend</div>
          <div className="h-72">
            <ResponsiveContainer>
              <LineChart data={events}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="attendees" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="font-semibold mb-4">Channel Share</div>
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={Object.entries(groupByChannel()).map(([name, value]) => ({ name, value }))}
                     dataKey="value" nameKey="name" outerRadius={100} label />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="font-semibold mb-4">Revenue by Event</div>
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={events}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

function groupByChannel(){
  const map: Record<string, number> = {}
  for (const e of events){
    map[e.channel] = (map[e.channel] ?? 0) + e.attendees
  }
  return map
}
