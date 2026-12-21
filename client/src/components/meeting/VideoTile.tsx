import { User } from 'lucide-react'
import { cn } from '../../lib/cn'
import { useMediaStream } from '../../lib/useMediaStream'
import { Badge } from '../ui/Badge'
import type { SurfaceTone } from '../ui/tone'

type VideoTileProps = {
  displayName: string
  cameraOn: boolean
  micOn: boolean
  stream?: MediaStream | null
  local?: boolean
  sharingScreen?: boolean
  tone?: SurfaceTone
  className?: string
}

export function VideoTile({
  displayName,
  cameraOn,
  micOn,
  stream,
  local = false,
  sharingScreen = false,
  tone = 'call',
  className,
}: VideoTileProps) {
  const videoRef = useMediaStream(cameraOn ? stream : null)
  const showVideo = Boolean(cameraOn && stream)

  return (
    <article
      data-theme={tone === 'call' ? 'dark' : undefined}
      className={cn(
        'relative flex aspect-video min-h-40 overflow-hidden rounded-[12px] border bg-surface text-text',
        local ? 'border-primary' : 'border-border',
        className,
      )}
    >
      {showVideo ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={local}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-surface">
          <User
            aria-hidden="true"
            className="text-text-muted"
            size={36}
            strokeWidth={1.75}
          />
        </div>
      )}
      <div className="absolute inset-x-2 bottom-2 flex flex-wrap items-center gap-2">
        <Badge variant="neutral">{local ? `${displayName} (you)` : displayName}</Badge>
        {!micOn ? <Badge variant="neutral">Muted</Badge> : null}
        {!cameraOn ? <Badge variant="neutral">Camera off</Badge> : null}
        {cameraOn && !stream ? <Badge variant="primary">Camera on</Badge> : null}
        {sharingScreen ? <Badge variant="accent">Sharing</Badge> : null}
      </div>
    </article>
  )
}
