export const MEETING_STATUSES = [
  "created",
  "occupied",
  "grace",
  "closed",
  "expired",
] as const;

export type MeetingStatus = (typeof MEETING_STATUSES)[number];
