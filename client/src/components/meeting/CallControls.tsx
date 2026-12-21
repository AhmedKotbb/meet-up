import {
  Copy,
  Mic,
  MicOff,
  MonitorUp,
  PhoneOff,
  Video,
  VideoOff,
} from 'lucide-react'
import { cn } from '../../lib/cn'
import { IconButton } from '../ui/IconButton'

type CallControlsProps = {
  micOn: boolean
  cameraOn: boolean
  sharingScreen: boolean
  micDenied?: boolean
  cameraDenied?: boolean
  onMicToggle?: () => void
  onCameraToggle?: () => void
  onScreenShareToggle?: () => void
  onCopyLink?: () => void
  onLeave?: () => void
  className?: string
}

export function CallControls({
  micOn,
  cameraOn,
  sharingScreen,
  micDenied = false,
  cameraDenied = false,
  onMicToggle,
  onCameraToggle,
  onScreenShareToggle,
  onCopyLink,
  onLeave,
  className,
}: CallControlsProps) {
  return (
    <div
      data-theme="dark"
      className={cn(
        'flex flex-wrap items-center justify-center gap-3 rounded-[12px] border border-border bg-surface p-3',
        className,
      )}
    >
      <IconButton
        icon={micOn ? Mic : MicOff}
        label={micOn ? 'Mute microphone' : 'Unmute microphone'}
        variant="ghost"
        pressed={!micOn}
        tone="call"
        size="lg"
        disabled={micDenied}
        onClick={onMicToggle}
      />
      <IconButton
        icon={cameraOn ? Video : VideoOff}
        label={cameraOn ? 'Turn camera off' : 'Turn camera on'}
        variant="ghost"
        pressed={!cameraOn}
        tone="call"
        size="lg"
        disabled={cameraDenied}
        onClick={onCameraToggle}
      />
      <IconButton
        icon={MonitorUp}
        label={sharingScreen ? 'Stop screen share' : 'Share screen'}
        variant={sharingScreen ? 'primary' : 'ghost'}
        pressed={sharingScreen}
        tone="call"
        size="lg"
        onClick={onScreenShareToggle}
      />
      <IconButton
        icon={Copy}
        label="Copy meeting link"
        variant="ghost"
        tone="call"
        size="lg"
        onClick={onCopyLink}
      />
      <IconButton
        icon={PhoneOff}
        label="Leave meeting"
        variant="danger"
        tone="call"
        size="lg"
        onClick={onLeave}
      />
    </div>
  )
}
