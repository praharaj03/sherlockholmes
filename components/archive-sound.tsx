'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

type Tune = 'navigation' | 'action'
type ArchiveSoundContextValue = {
  soundEnabled: boolean
  setSoundEnabled: (enabled: boolean) => void
  playTune: (tune?: Tune) => void
}

const ArchiveSoundContext = createContext<ArchiveSoundContextValue | null>(null)

export function ArchiveSoundProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(true)
  const audioContext = useRef<AudioContext | null>(null)

  const playTune = useCallback((tune: Tune = 'navigation') => {
    if (!soundEnabled || typeof window === 'undefined') return

    const AudioContextConstructor = window.AudioContext
    if (!AudioContextConstructor) return

    const context = audioContext.current ?? new AudioContextConstructor()
    audioContext.current = context
    if (context.state === 'suspended') void context.resume()

    const notes = tune === 'navigation' ? [659.25, 783.99, 987.77] : [783.99, 1046.5]
    const now = context.currentTime

    notes.forEach((frequency, index) => {
      const oscillator = context.createOscillator()
      const envelope = context.createGain()
      const start = now + index * 0.1
      const end = start + 0.18

      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(frequency, start)
      envelope.gain.setValueAtTime(0.0001, start)
      envelope.gain.exponentialRampToValueAtTime(0.025, start + 0.025)
      envelope.gain.exponentialRampToValueAtTime(0.0001, end)
      oscillator.connect(envelope)
      envelope.connect(context.destination)
      oscillator.start(start)
      oscillator.stop(end)
    })
  }, [soundEnabled])

  useEffect(() => () => {
    if (audioContext.current && audioContext.current.state !== 'closed') {
      void audioContext.current.close()
    }
  }, [])

  return (
    <ArchiveSoundContext.Provider value={{ soundEnabled, setSoundEnabled, playTune }}>
      {children}
    </ArchiveSoundContext.Provider>
  )
}

export function useArchiveSound() {
  const context = useContext(ArchiveSoundContext)
  if (!context) throw new Error('useArchiveSound must be used within ArchiveSoundProvider')
  return context
}
