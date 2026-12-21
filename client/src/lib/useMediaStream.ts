import { useEffect, useRef } from 'react'

export function useMediaStream(stream?: MediaStream | null) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.srcObject = stream ?? null

    return () => {
      video.srcObject = null
    }
  }, [stream])

  return videoRef
}
