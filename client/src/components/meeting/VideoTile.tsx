import { MicOff, VideoOff } from 'lucide-react'
import { cn } from '../../lib/cn'
import { useMediaStream } from '../../lib/useMediaStream'
import { Avatar } from '../ui/Avatar'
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
      className={cn(
        'relative flex aspect-video min-h-40 overflow-hidden border-[3px] shadow-brutal',
        tone === 'call' ? 'border-bg bg-black text-bg' : 'border-ink bg-ink text-bg',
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
        <div className="flex h-full w-full items-center justify-center bg-call-bg">
          <Avatar name={displayName} size="lg" />
        </div>
      )}
      <div className="absolute inset-x-2 bottom-2 flex flex-wrap items-center gap-2">
        <Badge variant="accent">{local ? `${displayName} (you)` : displayName}</Badge>
        {!micOn ? (
          <Badge variant="danger">
            <MicOff aria-hidden="true" className="mr-1" size={12} strokeWidth={2.5} />
            Muted
          </Badge>
        ) : null}
        {!cameraOn ? (
          <Badge variant="neutral">
            <VideoOff aria-hidden="true" className="mr-1" size={12} strokeWidth={2.5} />
            Camera off
          </Badge>
        ) : null}
        {cameraOn && !stream ? <Badge variant="primary">Camera on</Badge> : null}
        {sharingScreen ? <Badge variant="success">Sharing</Badge> : null}
      </div>
    </article>
  )
}
