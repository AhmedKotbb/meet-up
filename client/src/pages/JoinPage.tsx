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
      setError('Enter a meeting link or meeting code.')
      return
    }

    setError('')
  }

  return (
    <div className="flex min-h-svh flex-col bg-bg text-text">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col px-4 py-8 sm:px-6 sm:py-10">
        <h1 className="text-[1.75rem] font-medium tracking-tight text-text sm:text-3xl">
          Join a meeting
        </h1>
        <p className="mt-3 font-normal text-text-muted">
          Paste a meeting link or meeting code to continue.
        </p>
        <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit}>
          <TextField
            label="Meeting link or code"
            placeholder="Paste a meeting link or code"
            value={value}
            onChange={(event) => {
              setValue(event.target.value)
              if (error) setError('')
            }}
            error={error || undefined}
            autoComplete="off"
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button type="submit" size="lg" className="w-full sm:w-auto">
              Join
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="w-full sm:w-auto"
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
