import { hobbies } from './data/objects'
import { GameBoy } from './GameBoy'

function Key({ children }: { children: string }) {
  return (
    <kbd className="inline-block min-w-6 rounded border border-b-2 border-muted/40 px-1.5 text-center font-mono text-xs text-ink">
      {children}
    </kbd>
  )
}

export function Hobbies() {
  return (
    <>
      <p className="mb-6 text-sm text-muted">
        Turn on the Game Boy, walk up to something and press A. You can also click or tap on things.
      </p>
      <ul className="mb-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        <li>
          <Key>W</Key> <Key>A</Key> <Key>S</Key> <Key>D</Key> walk
        </li>
        <li>
          <Key>O</Key> A button
        </li>
        <li>
          <Key>K</Key> B button
        </li>
      </ul>
      <GameBoy />
      <details className="mt-6 text-sm">
        <summary className="cursor-pointer text-muted">Read about my hobbies as plain text</summary>
        {hobbies.map((hobby) => (
          <div key={hobby.id} className="mt-3">
            <h3 className="font-bold text-ink">{hobby.title}</h3>
            <p>{hobby.pages.join(' ')}</p>
          </div>
        ))}
      </details>
    </>
  )
}
