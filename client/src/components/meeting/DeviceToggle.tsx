import { Mic, MicOff, Video, VideoOff } from 'lucide-react'
import { cn } from '../../lib/cn'
import { IconButton } from '../ui/IconButton'
import type { SurfaceTone } from '../ui/tone'

type DeviceToggleProps = {
  cameraOn: boolean
  micOn: boolean
  cameraDenied?: boolean
  micDenied?: boolean
  tone?: SurfaceTone
  onCameraToggle?: () => void
  onMicToggle?: () => void
  className?: string
}

export function DeviceToggle({
  cameraOn,
  micOn,
  cameraDenied = false,
  micDenied = false,
  tone = 'page',
  onCameraToggle,
  onMicToggle,
  className,
}: DeviceToggleProps) {
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="flex items-center gap-3">
        <IconButton
          icon={micOn ? Mic : MicOff}
          label={micOn ? 'Mute microphone' : 'Unmute microphone'}
          variant={micOn ? 'success' : 'danger'}
          pressed={!micOn}
          tone={tone}
          disabled={micDenied}
          onClick={onMicToggle}
        />
        <IconButton
          icon={cameraOn ? Video : VideoOff}
          label={cameraOn ? 'Turn camera off' : 'Turn camera on'}
          variant={cameraOn ? 'success' : 'danger'}
          pressed={!cameraOn}
          tone={tone}
          disabled={cameraDenied}
          onClick={onCameraToggle}
        />
      </div>
      {micDenied || cameraDenied ? (
        <p
          className={cn(
            'text-sm font-bold',
            tone === 'call' ? 'text-bg' : 'text-ink',
          )}
        >
          {micDenied && cameraDenied
            ? 'Microphone and camera permission denied. You can still join with both off.'
            : micDenied
              ? 'Microphone permission denied. You can still join muted.'
              : 'Camera permission denied. You can still join with camera off.'}
        </p>
      ) : null}
    </div>
  )
}
