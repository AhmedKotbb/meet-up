import { cn } from '../../lib/cn'
import { CopyField } from '../ui/CopyField'
import type { SurfaceTone } from '../ui/tone'

type MeetingIdentityProps = {
  meetingUrl: string
  meetingId: string
  tone?: SurfaceTone
  className?: string
}

export function MeetingIdentity({
  meetingUrl,
  meetingId,
  tone = 'page',
  className,
}: MeetingIdentityProps) {
  return (
    <div
      data-theme={tone === 'call' ? 'dark' : undefined}
      className={cn('flex w-full flex-col gap-4', className)}
    >
      <CopyField label="Meeting link" value={meetingUrl} tone={tone} />
      <CopyField label="Meeting ID" value={meetingId} tone={tone} />
    </div>
  )
}
