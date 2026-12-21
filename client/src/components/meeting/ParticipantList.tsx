import { cn } from '../../lib/cn'
import { Avatar } from '../ui/Avatar'
import { Badge } from '../ui/Badge'
import type { SurfaceTone } from '../ui/tone'
import type { MeetingParticipant } from './types'

type ParticipantRowProps = {
  participant: MeetingParticipant
  tone?: SurfaceTone
}

export function ParticipantRow({
  participant,
  tone = 'page',
}: ParticipantRowProps) {
  return (
    <li
      data-theme={tone === 'call' ? 'dark' : undefined}
      className="flex items-center justify-between gap-3 rounded-[12px] border border-border bg-surface px-3 py-2 text-text"
    >
      <div className="flex min-w-0 items-center gap-3">
        <Avatar name={participant.displayName} size="sm" />
        <p className="truncate font-medium">{participant.displayName}</p>
      </div>
      <div className="flex flex-wrap justify-end gap-2">
        {!participant.micOn ? <Badge variant="neutral">Muted</Badge> : null}
        {!participant.cameraOn ? <Badge variant="neutral">Camera off</Badge> : null}
        {participant.sharingScreen ? <Badge variant="accent">Sharing</Badge> : null}
      </div>
    </li>
  )
}

type ParticipantListProps = {
  participants: MeetingParticipant[]
  tone?: SurfaceTone
  className?: string
}

export function ParticipantList({
  participants,
  tone = 'page',
  className,
}: ParticipantListProps) {
  return (
    <section
      data-theme={tone === 'call' ? 'dark' : undefined}
      className={cn('flex flex-col gap-3 text-text', className)}
    >
      <h2 className="text-sm font-medium text-text-muted">
        In the meeting ({participants.length.toString()})
      </h2>
      {participants.length === 0 ? (
        <p className="font-normal text-text-muted">No one is in the call yet.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {participants.map((participant) => (
            <ParticipantRow
              key={participant.guestId}
              participant={participant}
              tone={tone}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
