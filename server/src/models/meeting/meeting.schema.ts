import { Schema, model } from "mongoose";
import { isCanonicalMeetingCode } from "../../common/meeting-code";
import { MEETING_STATUSES, MeetingStatus } from "../../common/meeting-statuses";

export interface Meeting {
  meetingCode: string;
  status: MeetingStatus;
  createdAt: Date;
  unusedExpiresAt: Date;
  firstCallJoinedAt: Date | null;
  graceStartedAt: Date | null;
  graceExpiresAt: Date | null;
  endedAt: Date | null;
  activeScreenShareGuestId: string | null;
}

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const meetingSchema = new Schema<Meeting>(
  {
    meetingCode: {
      type: String,
      required: true,
      unique: true,
      validate: {
        validator: isCanonicalMeetingCode,
        message: "meetingCode must use the form abc-defg-hij",
      },
    },
    status: {
      type: String,
      required: true,
      enum: MEETING_STATUSES,
    },
    createdAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    unusedExpiresAt: {
      type: Date,
      required: true,
    },
    firstCallJoinedAt: {
      type: Date,
      default: null,
    },
    graceStartedAt: {
      type: Date,
      default: null,
    },
    graceExpiresAt: {
      type: Date,
      default: null,
    },
    endedAt: {
      type: Date,
      default: null,
    },
    activeScreenShareGuestId: {
      type: String,
      default: null,
      validate: {
        validator(value: string | null) {
          return value === null || UUID_PATTERN.test(value);
        },
        message: "activeScreenShareGuestId must be a UUID or null",
      },
    },
  },
  {
    collection: "meetings",
    versionKey: false,
  },
);

export const MeetingModel = model<Meeting>("Meeting", meetingSchema);
