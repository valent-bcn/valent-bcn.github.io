// All hobby texts and where each hobby sits in the room.
// Each entry in `pages` is one screen of the dialogue box, so keep it short.

export type HobbyId = 'plants' | 'sport'

export interface Hobby {
  id: HobbyId
  title: string
  pages: string[]
  /** Room tiles [column, row] that open this hobby. The room is 10 x 9 tiles. */
  tiles: [number, number][]
}

export const hobbies: Hobby[] = [
  {
    id: 'plants',
    title: 'Plants',
    pages: [
      'My passion for plants started when I moved to Zurich.',
      'At the moment I have 5 orchids, 3 ferns and 4 Yucca palms.',
      'I am growing Clivias from seeds that I collected in Peru, even though the plant is originally from South Africa.',
      'I am also growing Lúcuma trees from seeds, but they are struggling with the Zurich weather.',
    ],
    tiles: [
      [0, 2],
      [1, 2],
      [2, 2],
      [3, 2],
      [0, 3],
      [0, 5],
    ],
  },
  {
    id: 'sport',
    title: 'Sport',
    pages: [
      'I try to go to the gym at least 3 times a week.',
      "It's incredible how much better one can sleep with some regular sport.",
    ],
    tiles: [
      [7, 2],
      [8, 2],
      [8, 5],
      [9, 5],
    ],
  },
]

export const welcome = 'WASD to walk. Face something and press O (A button). K (B button) closes the text.'
