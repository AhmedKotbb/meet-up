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
      className={cn(
        'relative flex min-h-64 w-full items-center justify-center overflow-hidden border-[3px] border-bg bg-black shadow-brutal',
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
        <div className="flex flex-col items-center gap-3 px-4 text-center text-bg">
          <MonitorUp aria-hidden="true" size={36} strokeWidth={2.5} />
          <p className="font-bold uppercase tracking-wide">Waiting for screen share</p>
        </div>
      )}
      <div className="absolute left-3 top-3">
        <Badge variant="success">{sharerName} is sharing</Badge>
      </div>
    </section>
  )
}
