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
      className={cn(
        'flex items-center justify-between gap-3 border-[3px] px-3 py-2 shadow-brutal-sm',
        tone === 'call' ? 'border-bg bg-call-bg text-bg' : 'border-ink bg-white text-ink',
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <Avatar name={participant.displayName} size="sm" />
        <p className="truncate font-bold">{participant.displayName}</p>
      </div>
      <div className="flex flex-wrap justify-end gap-2">
        {!participant.micOn ? <Badge variant="danger">Muted</Badge> : null}
        {!participant.cameraOn ? <Badge variant="neutral">Camera off</Badge> : null}
        {participant.sharingScreen ? <Badge variant="success">Sharing</Badge> : null}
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
    <section className={cn('flex flex-col gap-3', className)}>
      <h2
        className={cn(
          'text-sm font-bold uppercase tracking-wide',
          tone === 'call' ? 'text-bg' : 'text-ink',
        )}
      >
        In the meeting ({participants.length.toString()})
      </h2>
      {participants.length === 0 ? (
        <p className={cn('font-medium', tone === 'call' ? 'text-bg' : 'text-ink')}>
          No one is in the call yet.
        </p>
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
