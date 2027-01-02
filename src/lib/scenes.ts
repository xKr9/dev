/*
 * The moving parts of each scene, painted at art-pixel size over the static PNGs.
 * Every draw function takes a pen and the time in seconds, and repaints from scratch.
 */

type Point = [x: number, y: number]

/** Repeatable pseudo-random number from 0 to 1 */
const noise = (n: number) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453
  return x - Math.floor(x)
}

function createPen(ctx: CanvasRenderingContext2D, t: number) {
  const dot = (colour: string, x: number, y: number, w = 1, h = 1, a = 1) => {
    ctx.globalAlpha = a
    ctx.fillStyle = colour
    ctx.fillRect(Math.round(x), Math.round(y), w, h)
  }

  const steam = (x: number, y: number, puffs = 7, rise = 26) => {
    for (let i = 0; i < puffs; i++) {
      const q = (t * 0.32 + i / puffs) % 1
      dot(
        "#fff6e0",
        x + Math.sin(q * 7 + i) * (1 + q * 3),
        y - q * rise,
        q > 0.5 ? 2 : 1,
        2,
        (1 - q) * 0.6
      )
    }
  }

  const spokes = (x: number, y: number, radius: number, speed: number) => {
    for (let i = 0; i < 3; i++) {
      const a = t * speed + i * 2.094
      dot("#ffcf9a", x + Math.cos(a) * radius, y + Math.sin(a) * radius, 2, 2)
    }
  }

  const fairyLights = (bulbs: Point[]) =>
    bulbs.forEach(([x, y], i) => {
      const s = noise(i + Math.floor(t * 1.4 + noise(i) * 9))
      if (s < 0.22) dot("#c9783c", x - 1, y - 1, 3, 3, 0.8)
      else if (s > 0.8) {
        dot("#ffe9bd", x - 2, y, 5, 1, 0.55)
        dot("#ffe9bd", x, y - 2, 1, 5, 0.55)
      }
      dot("#ffb08a", x - 3, y - 3, 7, 7, 0.08 + 0.06 * Math.sin(t * 2 + i))
    })

  const dust = (
    x: number,
    y: number,
    w: number,
    h: number,
    count: number,
    colour = "#ffcf9a"
  ) => {
    for (let i = 0; i < count; i++) {
      const mx = x + ((noise(i) * w + t * (1 + noise(i + 40) * 2)) % w)
      const my =
        y +
        ((noise(i + 9) * h - t * (1.2 + noise(i + 3) * 2) + h * 99) % h) +
        Math.sin(t + i) * 2
      dot(
        colour,
        mx,
        my,
        1,
        1,
        0.25 + 0.45 * Math.abs(Math.sin(t * 0.7 + i * 2))
      )
    }
  }

  return { dot, steam, spokes, fairyLights, dust }
}

type Pen = ReturnType<typeof createPen>

/** Hero: lit windows and birds outside the bedroom window */
function roomBack({ dot }: Pen, t: number) {
  const n = Math.floor(t / 2)
  for (let i = 0; i < 26; i++) {
    if (noise(i + n * (i % 3 === 0 ? 1 : 0)) > 0.4) {
      dot(
        ["#ffd36f", "#ffe9bd", "#ffb08a"][i % 3],
        252 + noise(i + 60) * 166,
        112 + noise(i + 90) * 36,
        1,
        2
      )
    }
  }

  const flown = (t * 7) % 420
  for (let i = 0; i < 4; i++) {
    const x = 440 - flown + i * 9 + (i % 2) * 3
    const y = 62 + i * 3 + Math.sin(t + i) * 2
    const wing = Math.floor(t * 5 + i) % 2 ? y - 1 : y + 1
    dot("#28164f", x, y)
    dot("#28164f", x - 2, wing, 2)
    dot("#28164f", x + 1, wing, 2)
  }
}

/** Hero: fairy lights, code typing itself, boombox reels, tea and the lamp */
function room({ dot, steam, spokes, fairyLights, dust }: Pen, t: number) {
  const drop = [18, 21, 22, 18, 18, 22, 21, 18, 21, 22, 18, 18, 22, 21, 18]
  fairyLights(drop.map((y, i) => [4 + i * 15, y + 1]))

  const lines = [
    [4, 14],
    [7, 22],
    [7, 12],
    [10, 25],
    [7, 18],
    [4, 9],
    [4, 20],
  ]
  let left = Math.floor(t * 5) % 90
  lines.forEach(([indent, length], i) => {
    const w = Math.max(0, Math.min(length, left))
    left -= length
    if (!w) return
    const colour = ["#74c9b0", "#ff8f8a", "#ffd36f", "#8fb4ea"][i % 4]
    dot(colour, 307 + indent, 130 + i * 4, Math.min(w, 7), 2)
    if (w > 8) dot("#b6f0d8", 315 + indent, 130 + i * 4, w - 8, 2)
  })
  if (Math.floor(t * 2) % 2) dot("#fff6e0", 311, 154, 3, 2)

  spokes(374, 160, 3, 2.4)
  spokes(407, 160, 3, 2.4)
  steam(286, 161)
  dust(236, 60, 200, 170, 26)
  dot("#ffb060", 196, 178, 36, 30, 0.05 + 0.03 * Math.sin(t * 3))
  // The dog breathing
  if (Math.sin(t * 1.1) > 0) dot("#f0a848", 158, 197, 8)
}

/** About: city windows and rain behind the glass */
function sillBack({ dot }: Pen, t: number) {
  for (let i = 0; i < 26; i++) {
    if (noise(i + Math.floor(t / 3) * (i % 3 ? 0 : 1)) > 0.45) {
      dot(
        ["#ffd36f", "#ffe9bd", "#b6f0d8"][i % 3],
        24 + noise(i + 60) * 430,
        190 + noise(i + 90) * 50,
        1,
        2
      )
    }
  }

  for (let i = 0; i < 190; i++) {
    const speed = 80 + noise(i) * 80
    const y = 14 + ((noise(i + 200) * 246 + t * speed) % 246)
    const x = 20 + ((noise(i + 400) * 440 - y * 0.16 + 440) % 440)
    // Fainter where the text sits
    const alpha = (x < 300 && y < 190 ? 0.22 : 0.42) + noise(i + 7) * 0.2
    dot(i % 4 ? "#8fb4ea" : "#cabfe0", x, y, 1, 3 + (i % 4), alpha)
  }
}

/** About: drips on the pane, the record turning and steam from the tea */
function sill({ dot, steam, dust }: Pen, t: number) {
  for (let i = 0; i < 22; i++) {
    const q = (t * (0.02 + noise(i) * 0.05) + noise(i + 20)) % 1
    const right = i < 15
    const x = right ? 324 + noise(i + 5) * 130 : 40 + noise(i + 5) * 260
    const y = (right ? 84 : 168) + q * 70
    dot("#cabfe0", x, y, 1, 2, 0.7)
    dot("#8fb4ea", x, y - 8, 1, 8, 0.22)
  }

  for (let i = 0; i < 8; i++) {
    const a = t * 2.6 + i * 0.785
    dot(
      i % 4 ? "#3c3060" : "#9a8ab8",
      192 + Math.cos(a) * 33,
      241 + Math.sin(a) * 6.6,
      3
    )
  }
  dot("#8a2f5a", 191 + Math.cos(t * 2.6) * 8, 241 + Math.sin(t * 2.6) * 1.8, 2)
  if (Math.floor(t * 1.5) % 2) dot("#ffb3cf", 176, 263, 3, 3)

  steam(385, 240, 9, 40)
  steam(454, 244, 5, 20)
  dust(324, 50, 130, 150, 12)
}

/** Projects: dust under the lamps */
function lamps({ dust }: Pen) {
  dust(20, 34, 440, 96, 40)
}

/** Skills: steam off the coffee and lamplight across the desk */
function desk({ dot, steam, dust }: Pen, t: number) {
  steam(22, 58, 10, 34)
  dust(60, 10, 380, 300, 26, "#ffe9bd")
  dot("#ffcf9a", 46, 28, 390, 290, 0.03 + 0.02 * Math.sin(t * 2.3))
}

/** Contact: stars, a shooting star and the train over the viaduct */
function stopBack({ dot }: Pen, t: number) {
  for (let i = 0; i < 24; i++) {
    if (Math.sin(t * 1.6 + i * 2.3) > 0.5) {
      dot("#ffffff", noise(i + 3) * 480, noise(i + 33) * 110)
    }
  }

  if (t % 13 < 0.7) {
    const q = (t % 13) / 0.7
    for (let i = 0; i < 9; i++) {
      dot("#fff6e0", 150 - q * 90 + i * 2, 14 + q * 34 - i, 2, 1, 1 - i / 9)
    }
  }

  const engine = 500 - ((t * 34 + 230) % 1040)
  for (let car = 0; car < 5; car++) {
    const x = engine + car * 78
    const first = car === 0
    if (x > 482 || x < -80) continue

    dot("#28164f", x + 4, 184, 68, 4)
    dot("#150c2e", x + 75, 180, 5, 3)
    dot("#150c2e", x + (first ? 4 : 0), 161, first ? 72 : 76, 24)
    dot("#ffe9bd", x + (first ? 5 : 1), 162, first ? 70 : 74, 21)
    dot("#fff6e0", x + (first ? 5 : 1), 162, first ? 70 : 74, 2)
    dot("#d0588f", x + (first ? 2 : 1), 176, first ? 73 : 74, 4)
    dot("#8a2f5a", x + 1, 180, 74, 4)

    for (let w = 0; w < 6; w++) {
      const wx = x + 8 + w * 11
      if (w === 3) {
        dot("#9a8ab8", wx, 165, 8, 17)
        dot("#ffcf9a", wx + 1, 166, 6, 7)
      } else {
        dot("#46256f", wx, 165, 9, 9)
        dot("#ffb060", wx + 1, 166, 7, 7)
        dot("#ffe9bd", wx + 1, 166, 7, 2)
      }
    }

    if (first) {
      dot("#150c2e", x + 4, 161, 1, 8)
      dot("#3a4a94", x + 4, 165, 5, 8)
      dot("#8fb4ea", x + 5, 166, 3, 3)
      dot("#ffffff", x + 2, 178, 3, 3)
      dot("#ffe9bd", x - 30, 177, 32, 5, 0.22)
      dot("#ffe9bd", x - 16, 178, 18, 3, 0.3)
    }
    if (car === 2) {
      dot("#46256f", x + 34, 156, 1, 5)
      dot("#46256f", x + 30, 155, 9)
    }
    for (const wheel of [8, 16, 56, 64]) dot("#6a5a8c", x + wheel, 185, 5, 3)
  }
}

/** The moving parts of the dog on the bench. The rest of it is in stop-shack.png */
function dog({ dot }: Pen, t: number) {
  const wag = t % 7 < 3 ? Math.sin(t * 15) * 0.3 : 0
  for (let i = 0; i < 9; i++) {
    const x = 201 - i * (0.4 + wag)
    const y = 219 - i
    if (i === 8) dot("#150c2e", x, y, 2)
    else {
      dot("#150c2e", x - 1, y, 4)
      dot(i < 4 ? "#c9783c" : "#e4d3dc", x, y, 2)
    }
  }

  if (t % 4.3 < 0.15) {
    dot("#c9783c", 208, 202, 2)
    dot("#fff6e0", 214, 202, 2)
  }
}

/** Contact: lights on the shack, a moth, fireflies, the dog and music from the boombox */
function stop(pen: Pen, t: number) {
  const { dot, steam, fairyLights } = pen
  dog(pen, t)
  fairyLights(
    Array.from({ length: 23 }, (_, i) => [162 + i * 14, 107 + (i % 2) * 3])
  )
  steam(238, 216, 5, 16)

  for (let i = 0; i < 3; i++) {
    const a = t * 2.4 + i * 2.1
    dot(
      "#fff6e0",
      258 + Math.cos(a) * (12 + i * 3),
      134 + Math.sin(a * 1.4) * 5,
      1,
      1,
      0.8
    )
  }

  for (let i = 0; i < 12; i++) {
    if (Math.sin(t * 1.8 + i * 1.9) <= -0.1) continue
    const a = t * (0.3 + noise(i) * 0.4) + i * 5
    const x = 8 + noise(i + 8) * 165 + Math.cos(a) * 10
    const y = 224 + noise(i + 18) * 52 + Math.sin(a * 1.6) * 8
    dot("#ffd36f", x - 1, y - 1, 3, 3, 0.25)
    dot("#ffe9bd", x, y)
  }

  if (Math.floor(t * 3) % 2) dot("#ffd36f", 267, 220, 5, 2)
  for (let i = 0; i < 3; i++) {
    const q = (t * 0.22 + i / 3) % 1
    const x = 272 + Math.sin(q * 6 + i * 2) * 7 + i * 5
    const y = 200 - q * 44
    dot("#ffe9bd", x, y, 2, 2, 1 - q)
    dot("#ffe9bd", x + 1, y - 4, 1, 4, 1 - q)
    dot("#ffe9bd", x + 2, y - 4, 2, 1, 1 - q)
  }
  dot("#ffb0d0", 352, 270, 100, 3, 0.1 + 0.05 * Math.sin(t * 2.2))
}

const scenes = {
  roomBack,
  room,
  sillBack,
  sill,
  lamps,
  desk,
  stopBack,
  stop,
} satisfies Record<string, (pen: Pen, t: number) => void>

export type SceneName = keyof typeof scenes

export function paintScene(canvas: HTMLCanvasElement, t: number) {
  const draw = scenes[canvas.dataset.scene as SceneName]
  const ctx = canvas.getContext("2d")
  if (!draw || !ctx) return
  ctx.globalAlpha = 1
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  draw(createPen(ctx, t), t)
}
