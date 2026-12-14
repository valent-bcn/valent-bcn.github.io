import { useEffect, useRef, useState, type ButtonHTMLAttributes, type MouseEvent } from 'react'
import { createRoom, COLUMNS, ROWS, TILE, type Button, type Dialogue, type Room } from './room'
import './gameboy.css'

// WASD walks, O is A and K is B: like on the console, B sits lower left of A.
// Arrows, Enter and Escape work too.
const keys: Record<string, Button> = {
  w: 'up',
  a: 'left',
  s: 'down',
  d: 'right',
  o: 'a',
  k: 'b',
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  Enter: 'a',
  Escape: 'b',
}

const toButton = (event: KeyboardEvent) =>
  keys[event.key.length === 1 ? event.key.toLowerCase() : event.key]

// Keeps focus where it was, so that Enter does not re-press the last clicked button.
const keepFocus = (event: MouseEvent) => event.preventDefault()

function PadButton({
  button,
  room,
  ...props
}: { button: Button; room: () => Room | null } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const release = () => room()?.release(button)
  return (
    <button
      type="button"
      {...props}
      onMouseDown={keepFocus}
      onContextMenu={keepFocus}
      onPointerDown={() => room()?.press(button)}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      onClick={(event) => {
        // detail 0: activated with the keyboard, so there was no pointer event.
        if (event.detail !== 0) return
        room()?.press(button)
        release()
      }}
    />
  )
}

export function GameBoy() {
  const [on, setOn] = useState(false)
  const [dialogue, setDialogue] = useState<Dialogue | null>(null)
  const consoleRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const roomRef = useRef<Room | null>(null)
  const room = () => roomRef.current

  // The room and the keyboard listeners only exist while the console is on,
  // so the page scrolls normally when it is off.
  useEffect(() => {
    if (!on) return
    const current = createRoom(canvasRef.current!, setDialogue)
    roomRef.current = current
    consoleRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })

    const onKeyDown = (event: KeyboardEvent) => {
      const button = toButton(event)
      if (!button || event.ctrlKey || event.metaKey || event.altKey) return
      // Let Enter keep working on focused links and buttons.
      if (event.key === 'Enter' && (event.target as Element).closest('a, button, summary')) return
      event.preventDefault()
      if (!event.repeat) current.press(button)
    }
    const onKeyUp = (event: KeyboardEvent) => {
      const button = toButton(event)
      if (button) current.release(button)
    }
    const onBlur = () => current.releaseAll()

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
      current.destroy()
      roomRef.current = null
      setDialogue(null)
    }
  }, [on])

  return (
    <div ref={consoleRef} className="gbc">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Game Boy power"
        className="gbc-power"
        onMouseDown={keepFocus}
        onClick={() => setOn(!on)}
      >
        <span className="gbc-switch" aria-hidden="true" />
        {on ? 'ON' : 'OFF'}
      </button>

      <div className="gbc-bezel">
        <div className="gbc-led-row" aria-hidden="true">
          <span className={on ? 'gbc-led gbc-led-on' : 'gbc-led'} />
          POWER
        </div>
        <div className="gbc-screen">
          {on ? (
            <canvas
              ref={canvasRef}
              width={COLUMNS * TILE}
              height={ROWS * TILE}
              aria-label="A room with plants and gym weights"
              onClick={(event) => {
                const box = event.currentTarget.getBoundingClientRect()
                room()?.tap(
                  ((event.clientX - box.left) / box.width) * COLUMNS * TILE,
                  ((event.clientY - box.top) / box.height) * ROWS * TILE,
                )
              }}
            />
          ) : (
            <p className="gbc-off">Flip the switch to turn me on</p>
          )}
          <div aria-live="polite">
            {dialogue && (
              <button
                type="button"
                className="gbc-dialogue"
                onMouseDown={keepFocus}
                onClick={() => room()?.press('a')}
              >
                {dialogue.title && <strong>{dialogue.title}</strong>}
                <span>{dialogue.text}</span>
                <span className="gbc-more" aria-hidden="true">
                  {dialogue.more ? '▼' : '■'}
                </span>
              </button>
            )}
          </div>
        </div>
        <div className="gbc-brand" aria-hidden="true">
          <i>C</i>
          <i>O</i>
          <i>L</i>
          <i>O</i>
          <i>R</i>
        </div>
      </div>

      <div className="gbc-controls">
        <div className="gbc-dpad">
          <PadButton button="up" room={room} className="gbc-up" aria-label="Up" />
          <PadButton button="left" room={room} className="gbc-left" aria-label="Left" />
          <PadButton button="right" room={room} className="gbc-right" aria-label="Right" />
          <PadButton button="down" room={room} className="gbc-down" aria-label="Down" />
        </div>
        <div className="gbc-ab">
          <PadButton button="b" room={room} className="gbc-round">
            B
          </PadButton>
          <PadButton button="a" room={room} className="gbc-round gbc-a">
            A
          </PadButton>
        </div>
      </div>
    </div>
  )
}
