// Original pixel art, one character per pixel. '.' is transparent.

const colors: Record<string, string> = {
  k: '#20281c', // outline
  w: '#f8f8e8',
  g: '#3f9b46',
  G: '#1f6b3a',
  l: '#8fd05a',
  t: '#c8703c', // terracotta
  T: '#8c4a2c',
  b: '#8a5a32', // wood
  p: '#e06fb0', // orchid
  o: '#f08028', // clivia
  s: '#f2c098', // skin
  h: '#4a2e22', // hair
  r: '#d04848', // shirt
  n: '#3c5088', // trousers
  m: '#8890a0', // metal
  M: '#50586c',
}

const orchid = [
  '................',
  '....pp....pp....',
  '...pwpp..ppwp...',
  '....pp....pp....',
  '.....G...G......',
  '.....G..G.......',
  '......G.G..pp...',
  '......GG..ppwp..',
  '......G..G.pp...',
  '..ll..GGG.......',
  '..gll.G..llg....',
  '...ggllllgg.....',
  '....kkkkkkk.....',
  '....kwwwwwk.....',
  '.....kwwwk......',
  '.....kkkkk......',
]

const fern = [
  '................',
  '................',
  '.......g........',
  '...g..lgl..g....',
  '..lgl..g..lgl...',
  '.g.lg.lgl.gl.g..',
  'lgl.lg.g.gl.lgl.',
  '.glg.lgggl.glg..',
  '...gggGgGggg....',
  '.lg..GGGGG..gl..',
  '....kkkkkkkk....',
  '....kttttttk....',
  '....kTTTTTTk....',
  '.....ktttTk.....',
  '.....ktttTk.....',
  '.....kkkkkk.....',
]

const clivia = [
  '................',
  '................',
  '.......o.o......',
  '......ooooo.....',
  '.....o.ooo.o....',
  '.......oGo......',
  '........G.......',
  '.gg.....G....gg.',
  '..ggg...G..ggg..',
  '....gg..G.gg....',
  '.GGGGgggGggGGGG.',
  '....kkkkkkkk....',
  '....kttttttk....',
  '.....kttttk.....',
  '.....kTTTTk.....',
  '.....kkkkkk.....',
]

const lucuma = [
  '.....ll.........',
  '....lggl.ll.....',
  '.....gGlglgl....',
  '..ll..bglgg.....',
  '.lggl.b.gG......',
  '..gGgbb.........',
  '......b..ll.....',
  '......bblggl....',
  '......b..gg.....',
  '......b.........',
  '....kkkkkk......',
  '....kttttk......',
  '....kTTTTk......',
  '.....kttk.......',
  '.....kTTk.......',
  '.....kkkk.......',
]

// Two tiles tall.
const yucca = [
  '................',
  '......g..l......',
  '..l...g.lg...l..',
  '..gl..glg...lg..',
  '...gl.lgg..lg...',
  'l...glggglgg..l.',
  'ggl..ggGgGg..lg.',
  '..ggggGGGgggg...',
  '....lggGgglg....',
  '..lggg.b.ggggl..',
  '.gg....b....ggg.',
  '.g.....b......g.',
  '.......b........',
  '.......bl..l....',
  '......lbg.lg..l.',
  '...ll.gbglg..lg.',
  '....ggGbgGggg...',
  '.....gGbGgg.....',
  '...lggGbGggll...',
  '..gg...b....gg..',
  '.......b........',
  '.......bb.......',
  '.......bb.......',
  '...kkkkkkkkkk...',
  '...kttttttttk...',
  '...kkkkkkkkkk...',
  '....kTtttttk....',
  '....kTtttttk....',
  '....kTtttttk....',
  '.....kTttttk....',
  '.....kkkkkkk....',
  '................',
]

// Two tiles wide.
const rack = [
  '................................',
  '................................',
  '..kk....kk....kk....kk....kk....',
  '.kMMk..kMMk..kMMk..kMMk..kMMk...',
  '.kMMkmmkMMk..kMMkmmkMMk..kmmk...',
  '.kMMk..kMMk..kMMk..kMMk..kMMk...',
  '..kk....kk....kk....kk....kk....',
  '.kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.',
  '.kmmmmmmmmmmmmmmmmmmmmmmmmmmmmk.',
  '.kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.',
  '...kmk....................kmk...',
  '...kmk....................kmk...',
  '...kmk....................kmk...',
  '..kkkkk..................kkkkk..',
  '................................',
  '................................',
]

const barbell = [
  '................................',
  '................................',
  '................................',
  '....kk....................kk....',
  '...kMMk..................kMMk...',
  '..kkMMk..................kMMkk..',
  '.kMkMMk..................kMMkMk.',
  '.kMkMMkkkkkkkkkkkkkkkkkkkkMMkMk.',
  '.kMkMMkmmmmmmmmmmmmmmmmmmkMMkMk.',
  '.kMkMMkkkkkkkkkkkkkkkkkkkkMMkMk.',
  '.kMkMMk..................kMMkMk.',
  '..kkMMk..................kMMkk..',
  '...kMMk..................kMMk...',
  '....kk....................kk....',
  '................................',
  '................................',
]

const playerDown = [
  '................',
  '.....kkkkkk.....',
  '....khhhhhhk....',
  '...khhhhhhhhk...',
  '...khhsssshhk...',
  '...khsssssshk...',
  '...kskssssksk...',
  '....ksssssk.....',
  '.....kkkkkk.....',
  '....krrrrrrk....',
  '...ksrrrrrrsk...',
  '...ksrrrrrrsk...',
  '....knnnnnnk....',
  '....knnkknnk....',
  '....khhk.khhk...',
  '.....kk...kk....',
]

const playerUp = [
  '................',
  '.....kkkkkk.....',
  '....khhhhhhk....',
  '...khhhhhhhhk...',
  '...khhhhhhhhk...',
  '...khhhhhhhhk...',
  '...kshhhhhhsk...',
  '....khhhhhhk....',
  '.....kkkkkk.....',
  '....krrrrrrk....',
  '...ksrrrrrrsk...',
  '...ksrrrrrrsk...',
  '....knnnnnnk....',
  '....knnkknnk....',
  '....khhk.khhk...',
  '.....kk...kk....',
]

const playerLeft = [
  '................',
  '.....kkkkkk.....',
  '....khhhhhhk....',
  '...khhhhhhhhk...',
  '...ksssshhhhk...',
  '...ksssssshhk...',
  '...kskssssshk...',
  '....ksssssk.....',
  '.....kkkkk......',
  '.....krrrrk.....',
  '.....krsrrk.....',
  '.....krsrrk.....',
  '.....knnnnk.....',
  '.....knnnnk.....',
  '....khhhhk......',
  '.....kkkk.......',
]

export const sprites = {
  orchid,
  fern,
  clivia,
  lucuma,
  yucca,
  rack,
  barbell,
  playerDown,
  playerUp,
  playerLeft,
}

export type SpriteName = keyof typeof sprites

export function drawSprite(
  ctx: CanvasRenderingContext2D,
  name: SpriteName,
  x: number,
  y: number,
  mirror = false,
) {
  sprites[name].forEach((row, dy) => {
    for (let dx = 0; dx < row.length; dx++) {
      const color = colors[row[mirror ? row.length - 1 - dx : dx]]
      if (!color) continue
      ctx.fillStyle = color
      ctx.fillRect(x + dx, y + dy, 1, 1)
    }
  })
}
