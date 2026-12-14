// The room: drawing, movement, collisions and the dialogue. No React in here.
import { hobbies, welcome, type Hobby } from './data/objects'
import { drawSprite, type SpriteName } from './sprites'

export type Direction = 'up' | 'down' | 'left' | 'right'
export type Button = Direction | 'a' | 'b'

export interface Dialogue {
  title?: string
  text: string
  more: boolean
}

export const TILE = 16
export const COLUMNS = 10
export const ROWS = 9

const STEP_MS = 180
// A short tap only turns the player; holding the direction walks.
const TURN_MS = 90

const vectors: Record<Direction, [number, number]> = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
}

// [sprite, column, row]
const furniture: [SpriteName, number, number][] = [
  ['yucca', 0, 1],
  ['orchid', 1, 2],
  ['fern', 2, 2],
  ['clivia', 3, 2],
  ['lucuma', 0, 5],
  ['rack', 7, 2],
  ['barbell', 8, 5],
]

const hobbyAt = (column: number, row: number) =>
  hobbies.find((hobby) => hobby.tiles.some(([c, r]) => c === column && r === row))

function drawBackground(ctx: CanvasRenderingContext2D) {
  const rect = (color: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }

  // Wall
  rect('#f0e8b8', 0, 0, 160, 32)
  for (let x = 0; x < 160; x += 8) rect('#e4d898', x, 0, 2, 28)
  rect('#8a5a32', 0, 28, 160, 4)

  // Window
  rect('#20281c', 64, 4, 32, 20)
  rect('#98d0f0', 66, 6, 28, 16)
  rect('#f8f8e8', 79, 6, 2, 16)
  rect('#f8f8e8', 70, 9, 6, 2)

  // Wooden floor
  rect('#d8a868', 0, 32, 160, 112)
  for (let y = 32; y < 144; y += 8) {
    rect('#c08c50', 0, y + 7, 160, 1)
    for (let x = (y / 8) % 2 ? 12 : 28; x < 160; x += 32) rect('#c08c50', x, y, 1, 7)
  }

  // Rug
  rect('#a83838', 48, 72, 64, 48)
  rect('#f0e8b8', 50, 74, 60, 44)
  rect('#c85048', 52, 76, 56, 40)
}

export function createRoom(
  canvas: HTMLCanvasElement,
  onDialogue: (dialogue: Dialogue | null) => void,
) {
  const ctx = canvas.getContext('2d')!
  const player = { column: 4, row: 5, facing: 'down' as Direction }
  let step: { fromColumn: number; fromRow: number; start: number } | null = null
  let turnedAt = -Infinity
  let steps = 0
  let held: Direction[] = []
  let reading: { hobby?: Hobby; pages: string[]; page: number } | null = null
  let frame = 0

  const show = () =>
    onDialogue(
      reading && {
        title: reading.hobby?.title,
        text: reading.pages[reading.page],
        more: reading.page < reading.pages.length - 1,
      },
    )

  const read = (hobby: Hobby | undefined, pages = hobby?.pages) => {
    if (!pages) return
    reading = { hobby, pages, page: 0 }
    held = []
    show()
  }

  const advance = () => {
    if (!reading) return
    if (reading.page < reading.pages.length - 1) reading.page++
    else reading = null
    show()
  }

  const isBlocked = (column: number, row: number) =>
    column < 0 || column >= COLUMNS || row < 2 || row >= ROWS || hobbyAt(column, row) !== undefined

  const update = (now: number) => {
    if (step && now - step.start >= STEP_MS) step = null
    const direction = held[held.length - 1]
    if (step || reading || !direction || now - turnedAt < TURN_MS) return
    player.facing = direction
    const [dx, dy] = vectors[direction]
    if (isBlocked(player.column + dx, player.row + dy)) return
    step = { fromColumn: player.column, fromRow: player.row, start: now }
    player.column += dx
    player.row += dy
    steps++
  }

  const draw = (now: number) => {
    drawBackground(ctx)
    for (const [name, column, row] of furniture) drawSprite(ctx, name, column * TILE, row * TILE)

    let x = player.column * TILE
    let y = player.row * TILE
    let lift = 0
    if (step) {
      const progress = Math.min((now - step.start) / STEP_MS, 1)
      x = Math.round((step.fromColumn + (player.column - step.fromColumn) * progress) * TILE)
      y = Math.round((step.fromRow + (player.row - step.fromRow) * progress) * TILE)
      lift = progress > 0.25 && progress < 0.75 ? 1 : 0
    }
    const { facing } = player
    const sprite =
      facing === 'up' ? 'playerUp' : facing === 'down' ? 'playerDown' : 'playerLeft'
    // Walking up or down alternates the leading foot by mirroring the sprite.
    const mirror =
      facing === 'right' || (lift === 1 && steps % 2 === 0 && (facing === 'up' || facing === 'down'))
    drawSprite(ctx, sprite, x, y - lift - 2, mirror)
  }

  const loop = (now: number) => {
    update(now)
    draw(now)
    frame = requestAnimationFrame(loop)
  }
  frame = requestAnimationFrame(loop)
  read(undefined, [welcome])

  return {
    press(button: Button) {
      if (button === 'a') {
        if (reading) return advance()
        if (step) return
        const [dx, dy] = vectors[player.facing]
        read(hobbyAt(player.column + dx, player.row + dy))
      } else if (button === 'b') {
        reading = null
        show()
      } else if (!reading) {
        held = [...held.filter((d) => d !== button), button]
        if (!step && player.facing !== button) {
          player.facing = button
          turnedAt = performance.now()
        }
      }
    },
    release(button: Button) {
      held = held.filter((d) => d !== button)
    },
    releaseAll() {
      held = []
    },
    /** Click or tap on the screen, in canvas pixels. */
    tap(x: number, y: number) {
      if (reading) return advance()
      const column = Math.floor(x / TILE)
      const row = Math.floor(y / TILE)
      // The yucca also reaches one tile above its own row.
      read(hobbyAt(column, row) ?? (column === 0 && row === 1 ? hobbyAt(0, 2) : undefined))
    },
    destroy() {
      cancelAnimationFrame(frame)
    },
  }
}

export type Room = ReturnType<typeof createRoom>
