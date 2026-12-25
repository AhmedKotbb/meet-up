import { randomInt } from "crypto";

const LETTERS = "abcdefghijklmnopqrstuvwxyz";
const COMPACT_CODE_LENGTH = 10;

export const MEETING_CODE_PATTERN = /^[a-z]{3}-[a-z]{4}-[a-z]{3}$/;

export function generateMeetingCode(): string {
  let compact = "";

  for (let index = 0; index < COMPACT_CODE_LENGTH; index += 1) {
    compact += LETTERS[randomInt(LETTERS.length)];
  }

  return formatMeetingCode(compact);
}

export function normalizeMeetingCode(value: string): string | null {
  const compact = value.trim().toLowerCase().replace(/[\s-]/g, "");

  if (!/^[a-z]{10}$/.test(compact)) {
    return null;
  }

  return formatMeetingCode(compact);
}

export function isMeetingCode(value: string): boolean {
  return normalizeMeetingCode(value) !== null;
}

export function isCanonicalMeetingCode(value: string): boolean {
  return MEETING_CODE_PATTERN.test(value);
}

function formatMeetingCode(compact: string): string {
  return `${compact.slice(0, 3)}-${compact.slice(3, 7)}-${compact.slice(7)}`;
}
