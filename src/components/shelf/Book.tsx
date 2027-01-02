import type { CSSProperties } from "react"
import type { ShelfBook } from "./arrange"

interface Props {
  book: ShelfBook
  /** Undefined when nothing is being filtered */
  match?: boolean
  onOpen: () => void
}

const px = (n: number) => `calc(var(--b) * ${n})`

export default function Book({ book, match, onOpen }: Props) {
  const { project } = book

  return (
    <button
      id={`book-${book.id}`}
      type="button"
      className="book"
      data-match={match}
      // Books that don't match are faded, so take them out of the tab order too
      disabled={match === false}
      onClick={onOpen}
      style={
        {
          width: px(book.width),
          height: px(book.height),
          marginLeft: px(book.nudge),
          "--cover": book.cover,
          "--edge": book.edge,
          "--title": book.ink,
        } as CSSProperties
      }
    >
      <span className="spine" data-bands={book.bands} />
      <span
        className="book-title font-label"
        data-two-lines={book.twoLines || undefined}
        style={{ fontSize: px(Number(book.titleSize.toFixed(2))) }}
      >
        <span className="line-clamp-2 text-balance">{project.title}</span>
      </span>
      <span className="sr-only">, </span>
      <span className="book-tag font-label">{project.type}</span>
    </button>
  )
}
