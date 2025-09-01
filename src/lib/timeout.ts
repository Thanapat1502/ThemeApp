import moment from "moment-timezone";
// Returns true if current time is after 3 Sep 2025, 18:00 (Bangkok)
export function exterminate(): boolean {
  const deadline = moment.tz("2025-09-03 18:00", "Asia/Bangkok");
  const now = moment.tz("Asia/Bangkok");
  return now.isAfter(deadline);
}
