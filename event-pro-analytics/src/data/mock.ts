
import { EventRecord } from '../types'

export const events: EventRecord[] = [
  { id: 'e1', name: 'Tech Summit 2025', date: '2025-07-12', attendees: 820, revenue: 164000, channel: 'Email' },
  { id: 'e2', name: 'AI Expo', date: '2025-08-02', attendees: 560, revenue: 112000, channel: 'Social' },
  { id: 'e3', name: 'Startup Mixer', date: '2025-08-18', attendees: 240, revenue: 36000, channel: 'Referral' },
  { id: 'e4', name: 'Developer Day', date: '2025-09-05', attendees: 1200, revenue: 300000, channel: 'Search' },
  { id: 'e5', name: 'Product Launch Q3', date: '2025-09-20', attendees: 430, revenue: 86000, channel: 'Email' }
]

export function kpi() {
  const totalEvents = events.length
  const totalAttendees = events.reduce((a, e) => a + e.attendees, 0)
  const totalRevenue = events.reduce((a, e) => a + e.revenue, 0)
  const avgRevenue = totalRevenue / totalEvents
  return { totalEvents, totalAttendees, totalRevenue, avgRevenue }
}
