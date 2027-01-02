import type { ImageMetadata } from "astro"
import type { Project } from "@/config/projects"
import boombox from "@/assets/pixel/deco-boombox.png"
import mug from "@/assets/pixel/deco-mug.png"
import pencils from "@/assets/pixel/deco-pencils.png"
import picture from "@/assets/pixel/deco-picture.png"
import plant from "@/assets/pixel/deco-plant.png"
import teapot from "@/assets/pixel/deco-teapot.png"

/** Book sizes are in shelf pixels. Books lie flat, so width is the long side. */
interface Cover {
  width: number
  height: number
  cover: string
  edge: string
  ink: string
  bands: "single" | "double" | "studs" | "wide"
}

const CREAM = "var(--color-cream)"
const INK = "var(--color-ink)"

// prettier-ignore
const covers: Cover[] = [
  { width: 116, height: 20, cover: "#46256f", edge: "#713a90", ink: CREAM, bands: "double" },
  { width: 122, height: 22, cover: "#d0588f", edge: "#ff8fb0", ink: INK, bands: "wide" },
  { width: 110, height: 19, cover: "#27707a", edge: "#3f9a94", ink: CREAM, bands: "single" },
  { width: 118, height: 21, cover: "#f5825a", edge: "#ffb08a", ink: INK, bands: "studs" },
  { width: 114, height: 22, cover: "#e8bd8c", edge: "#fff6e0", ink: INK, bands: "double" },
  { width: 121, height: 20, cover: "#232a66", edge: "#3a4a94", ink: CREAM, bands: "wide" },
  { width: 108, height: 19, cover: "#6fa764", edge: "#a5cf7c", ink: INK, bands: "studs" },
  { width: 119, height: 22, cover: "#f0a848", edge: "#ffd36f", ink: INK, bands: "single" },
  { width: 122, height: 21, cover: "#9a8ab8", edge: "#cabfe0", ink: INK, bands: "double" },
  { width: 112, height: 20, cover: "#8a2f4a", edge: "#e2554f", ink: CREAM, bands: "wide" },
  { width: 117, height: 22, cover: "#3a4a94", edge: "#5a76c4", ink: CREAM, bands: "studs" },
  { width: 113, height: 19, cover: "#8c5054", edge: "#b06e5c", ink: CREAM, bands: "single" },
]

/** Which spots on the shelves hold ornaments instead of books */
const ornaments: Record<number, ImageMetadata[]> = {
  2: [plant, boombox],
  3: [pencils, mug],
  7: [picture, teapot],
}

const MAX_PER_PILE = 4
/** Titles that would need to be smaller than this go onto two lines instead */
const MIN_TITLE_SIZE = 8
/** Thick enough for two lines, and four of them still fit on a shelf */
const THICK = 24
const NUDGES = [0, 3, 1, 5, 2]

export interface ShelfBook extends Cover {
  id: number
  project: Project
  /** How far the book sticks out from the pile */
  nudge: number
  titleSize: number
  twoLines: boolean
}

export type Spot =
  | { kind: "pile"; books: ShelfBook[] }
  | { kind: "ornaments"; images: ImageMetadata[] }

export function toBooks(projects: Project[]): ShelfBook[] {
  return projects.map((project, id) => {
    // Shift the colours along each time round so columns don't match
    const cover = covers[(id + Math.floor(id / 12) * 5) % covers.length]
    const fit = (cover.width - 47) / (project.title.length * 0.44)
    const twoLines = fit < MIN_TITLE_SIZE
    return {
      ...cover,
      height: twoLines ? THICK : cover.height,
      id,
      project,
      nudge: NUDGES[id % NUDGES.length] * (cover.width > 119 ? 0.3 : 1),
      titleSize: Math.max(MIN_TITLE_SIZE, Math.min(13, fit)),
      twoLines,
    }
  })
}

export function arrange(books: ShelfBook[]): Spot[] {
  // An even number of piles, so shelves that hold two at a time are always full
  let pilesLeft = Math.ceil(books.length / MAX_PER_PILE / 2) * 2
  const spots: Spot[] = []
  let placed = 0
  while (placed < books.length) {
    const images = ornaments[spots.length]
    if (images) {
      spots.push({ kind: "ornaments", images })
    } else {
      const size = Math.ceil((books.length - placed) / pilesLeft)
      spots.push({ kind: "pile", books: books.slice(placed, placed + size) })
      placed += size
      pilesLeft -= 1
    }
  }
  return spots
}
