
export type EventRecord = {
  id: string;
  name: string;
  date: string; // ISO
  attendees: number;
  revenue: number;
  channel: "Email" | "Social" | "Search" | "Referral";
};
