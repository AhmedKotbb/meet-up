import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, SiteHeader, TextField } from '../components'

export function JoinPage() {
  const navigate = useNavigate()
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = value.trim()

    if (!trimmed) {
      setError('Enter a meeting link or meeting ID.')
      return
    }

    setError('')
  }

  return (
    <div className="flex min-h-svh flex-col bg-bg text-text">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-medium tracking-tight text-text">
          Join a meeting
        </h1>
        <p className="mt-3 font-normal text-text-muted">
          Paste a meeting link or meeting ID to continue.
        </p>
        <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit}>
          <TextField
            label="Meeting link or ID"
            placeholder="Paste a meeting link or ID"
            value={value}
            onChange={(event) => {
              setValue(event.target.value)
              if (error) setError('')
            }}
            error={error || undefined}
            autoComplete="off"
          />
          <div className="flex flex-wrap gap-3">
            <Button type="submit" size="lg">
              Join
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => navigate('/')}
            >
              Back
            </Button>
          </div>
        </form>
      </main>
    </div>
  )
}
