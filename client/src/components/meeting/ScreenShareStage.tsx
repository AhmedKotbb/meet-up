import { MonitorUp } from 'lucide-react'
import { cn } from '../../lib/cn'
import { useMediaStream } from '../../lib/useMediaStream'
import { Badge } from '../ui/Badge'

type ScreenShareStageProps = {
  sharerName: string
  stream?: MediaStream | null
  className?: string
}

export function ScreenShareStage({
  sharerName,
  stream,
  className,
}: ScreenShareStageProps) {
  const videoRef = useMediaStream(stream)

  return (
    <section
      data-theme="dark"
      className={cn(
        'relative flex min-h-64 w-full items-center justify-center overflow-hidden rounded-[12px] border border-border bg-surface',
        className,
      )}
    >
      {stream ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="h-full w-full object-contain"
        />
      ) : (
        <div className="flex flex-col items-center gap-3 px-4 text-center text-text-muted">
          <MonitorUp aria-hidden="true" size={36} strokeWidth={1.75} />
          <p className="font-medium">Waiting for screen share</p>
        </div>
      )}
      <div className="absolute left-3 top-3">
        <Badge variant="accent">{sharerName} is sharing</Badge>
      </div>
    </section>
  )
}
