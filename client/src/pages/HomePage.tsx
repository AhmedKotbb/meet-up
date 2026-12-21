// Live chat is out of scope in the current PRDs.
// import { MessageSquare } from 'lucide-react'
import { Monitor, User, Video } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button, SiteHeader } from '../components'
import { cn } from '../lib/cn'

const previewTiles = [
  { id: 'local', highlighted: true },
  { id: 'guest-2', highlighted: false },
  { id: 'guest-3', highlighted: false },
  { id: 'guest-4', highlighted: false },
] as const

const features = [
  { icon: Video, label: 'HD video calls' },
  { icon: Monitor, label: 'Screen sharing' },
  // Live chat is out of scope in the current PRDs.
  // { icon: MessageSquare, label: 'Live chat' },
] as const

export function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-svh flex-col bg-bg text-text">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6">
        <section className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
          <div className="flex max-w-xl flex-col gap-5">
            <h1 className="text-[2rem] font-semibold tracking-tight text-text sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              Face to face, in one click
            </h1>
            <p className="text-base font-normal text-text-muted sm:text-lg">
              Start a video call and share the link.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button size="lg" className="w-full sm:w-auto">
                New meeting
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => navigate('/join')}
              >
                Join with code
              </Button>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="grid grid-cols-2 gap-2 sm:gap-3"
          >
            {previewTiles.map((tile) => (
              <div
                key={tile.id}
                className={cn(
                  'flex aspect-[16/10] items-center justify-center rounded-[12px] bg-surface',
                  tile.highlighted
                    ? 'border-2 border-primary'
                    : 'border border-transparent',
                )}
              >
                <User
                  className="text-text-muted"
                  size={32}
                  strokeWidth={1.75}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8">
          {features.map((feature) => (
            <div
              key={feature.label}
              className="flex flex-col items-start gap-3 border-t border-border pt-5"
            >
              <feature.icon
                aria-hidden="true"
                className="text-primary"
                size={22}
                strokeWidth={1.75}
              />
              <p className="text-sm font-normal text-text-muted">{feature.label}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
