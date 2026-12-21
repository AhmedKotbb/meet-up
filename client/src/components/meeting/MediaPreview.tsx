import { VideoOff } from 'lucide-react'
import { cn } from '../../lib/cn'
import { useMediaStream } from '../../lib/useMediaStream'
import { Avatar } from '../ui/Avatar'

type MediaPreviewProps = {
  displayName: string
  cameraOn: boolean
  stream?: MediaStream | null
  className?: string
}

export function MediaPreview({
  displayName,
  cameraOn,
  stream,
  className,
}: MediaPreviewProps) {
  const videoRef = useMediaStream(cameraOn ? stream : null)
  const showVideo = Boolean(cameraOn && stream)

  return (
    <div
      className={cn(
        'relative flex aspect-video w-full items-center justify-center overflow-hidden border-[3px] border-ink bg-call-bg shadow-brutal',
        className,
      )}
    >
      {showVideo ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex flex-col items-center gap-3 text-bg">
          <Avatar name={displayName || 'Guest'} size="lg" />
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
            {cameraOn ? (
              'Camera on'
            ) : (
              <>
                <VideoOff aria-hidden="true" size={16} strokeWidth={2.5} />
                Camera off
              </>
            )}
          </p>
        </div>
      )}
    </div>
  )
}
