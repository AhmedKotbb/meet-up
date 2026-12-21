import { User, VideoOff } from 'lucide-react'
import { cn } from '../../lib/cn'
import { useMediaStream } from '../../lib/useMediaStream'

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
        'relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-[12px] border border-border bg-surface',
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
        <div className="flex flex-col items-center gap-3 text-text-muted">
          <User aria-hidden="true" size={36} strokeWidth={1.75} />
          <p className="flex items-center gap-2 text-sm font-medium">
            {cameraOn ? (
              `${displayName || 'Guest'} · Camera on`
            ) : (
              <>
                <VideoOff aria-hidden="true" size={16} strokeWidth={2} />
                Camera off
              </>
            )}
          </p>
        </div>
      )}
    </div>
  )
}
