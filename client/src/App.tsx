import { useState } from 'react'
import { Plus } from 'lucide-react'
import {
  Alert,
  AppShell,
  Avatar,
  Badge,
  Button,
  CallControls,
  Card,
  CopyField,
  DeviceToggle,
  IconButton,
  MediaPreview,
  MeetingIdentity,
  ParticipantList,
  ScreenShareStage,
  Spinner,
  TextField,
  VideoTile,
} from './components'
import type { MeetingParticipant } from './components'

const sampleParticipants: MeetingParticipant[] = [
  {
    guestId: '1',
    displayName: 'Ahmed',
    cameraOn: false,
    micOn: false,
    sharingScreen: false,
  },
  {
    guestId: '2',
    displayName: 'Samira Nour',
    cameraOn: true,
    micOn: true,
    sharingScreen: true,
  },
]

function App() {
  const [joinValue, setJoinValue] = useState('not-a-meeting')
  const [displayName, setDisplayName] = useState('')
  const [cameraOn, setCameraOn] = useState(false)
  const [micOn, setMicOn] = useState(false)
  const [sharingScreen, setSharingScreen] = useState(false)
  const [copiedFromControls, setCopiedFromControls] = useState(false)

  return (
    <AppShell
      title="Meet Up kit"
      actions={<Badge variant="accent">Gallery</Badge>}
    >
      <div className="flex flex-col gap-8">
        <section className="flex flex-col gap-3">
          <h1 className="text-3xl font-medium text-text">
            Component gallery
          </h1>
          <p className="max-w-2xl font-normal text-text-muted">
            Temporary preview of the shared kit. Screens will use these pieces
            later.
          </p>
        </section>

        <Card title="Buttons">
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="success">Success</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="primary" icon={Plus}>
              With icon
            </Button>
            <Button variant="primary" loading>
              Loading
            </Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
          </div>
        </Card>

        <Card title="Icon buttons">
          <div className="flex flex-wrap gap-3">
            <IconButton icon={Plus} label="Add" variant="primary" />
            <IconButton icon={Plus} label="Add accent" variant="accent" />
            <IconButton icon={Plus} label="Disabled add" disabled />
          </div>
        </Card>

        <Card title="Fields">
          <div className="grid gap-4 md:grid-cols-2">
            <TextField
              label="Meeting link or ID"
              placeholder="Paste a meeting link or ID"
              value={joinValue}
              onChange={(event) => setJoinValue(event.target.value)}
              error="This meeting link or ID cannot be used."
            />
            <TextField
              label="Display name"
              placeholder="Your name"
              helperText="Required before joining the call. 1 to 50 characters."
              value={displayName}
              onChange={(event) => setDisplayName(event.target.value)}
            />
            <TextField label="Disabled field" value="Locked" disabled readOnly />
            <CopyField
              label="Meeting link"
              value="https://meet.example/meet/11111111-1111-4111-8111-111111111111"
            />
          </div>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          <Alert variant="error" title="Join failed">
            This meeting is closed, expired, invalid, or unknown.
          </Alert>
          <Alert variant="info" title="Lobby">
            Camera starts off. Microphone starts muted.
          </Alert>
        </div>

        <Card title="Badges, avatar, spinner">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Neutral</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="success">Sharing</Badge>
            <Badge variant="danger">Muted</Badge>
            <Avatar name="Ahmed" />
            <Avatar name="Samira Nour" size="lg" />
            <Spinner />
          </div>
        </Card>

        <Card title="Lobby widgets">
          <div className="grid gap-4 lg:grid-cols-2">
            <MediaPreview
              displayName={displayName || 'Guest'}
              cameraOn={cameraOn}
            />
            <div className="flex flex-col gap-4">
              <DeviceToggle
                cameraOn={cameraOn}
                micOn={micOn}
                onCameraToggle={() => setCameraOn((value) => !value)}
                onMicToggle={() => setMicOn((value) => !value)}
              />
              <DeviceToggle cameraOn={false} micOn={false} cameraDenied micDenied />
              <MeetingIdentity
                meetingUrl="https://meet.example/meet/11111111-1111-4111-8111-111111111111"
                meetingId="11111111-1111-4111-8111-111111111111"
              />
            </div>
          </div>
        </Card>

        <section
          data-theme="dark"
          className="flex flex-col gap-4 rounded-[12px] border border-border bg-bg p-5 text-text"
        >
          <h2 className="text-lg font-medium text-text">
            Call widgets
          </h2>
          <div className="grid gap-4 lg:grid-cols-2">
            <VideoTile
              displayName={displayName || 'Ahmed'}
              cameraOn={cameraOn}
              micOn={micOn}
              local
            />
            <VideoTile
              displayName="Samira Nour"
              cameraOn={false}
              micOn
              sharingScreen
            />
          </div>
          <ScreenShareStage
            sharerName="Samira Nour"
            className="min-h-56"
          />
          <ParticipantList participants={sampleParticipants} tone="call" />
          <MeetingIdentity
            tone="call"
            meetingUrl="https://meet.example/meet/11111111-1111-4111-8111-111111111111"
            meetingId="11111111-1111-4111-8111-111111111111"
          />
          <CallControls
            micOn={micOn}
            cameraOn={cameraOn}
            sharingScreen={sharingScreen}
            onMicToggle={() => setMicOn((value) => !value)}
            onCameraToggle={() => setCameraOn((value) => !value)}
            onScreenShareToggle={() => setSharingScreen((value) => !value)}
            onCopyLink={() => {
              void navigator.clipboard.writeText(
                'https://meet.example/meet/11111111-1111-4111-8111-111111111111',
              )
              setCopiedFromControls(true)
            }}
          />
          {copiedFromControls ? (
            <p className="text-center text-sm font-medium text-text-muted">
              Meeting link copied
            </p>
          ) : null}
        </section>
      </div>
    </AppShell>
  )
}

export default App
