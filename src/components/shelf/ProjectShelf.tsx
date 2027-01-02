import { AnimatePresence } from "motion/react"
import { useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { Project } from "@/config/projects"
import { arrange, toBooks } from "./arrange"
import Book from "./Book"
import BookNotes from "./BookNotes"
import SwapView from "./SwapView"
import { useBookTransition } from "./useBookTransition"

const ALL = "All"

function statusText(filtering: boolean, count: number) {
  if (!filtering) return "Pick a book to read about it."
  if (count === 0)
    return "Nothing on the shelf matches that. Try a shorter search."
  return count === 1 ? "1 book pulled out." : `${count} books pulled out.`
}

export default function ProjectShelf({ projects }: { projects: Project[] }) {
  const { openId, show, scope, onLeave } = useBookTransition()
  const [type, setType] = useState(ALL)
  const [query, setQuery] = useState("")

  const books = useMemo(() => toBooks(projects), [projects])
  const spots = useMemo(() => arrange(books), [books])
  const types = [ALL, ...new Set(projects.map((project) => project.type))]

  const search = query.trim().toLowerCase()
  const filtering = type !== ALL || search !== ""
  const found = books.filter(
    ({ project }) =>
      (type === ALL || project.type === type) &&
      `${project.title} ${project.type}`.toLowerCase().includes(search)
  )
  const openAt = found.findIndex((book) => book.id === openId)
  const openBook = found[openAt]

  const step = (by: number) =>
    show(found[(openAt + by + found.length) % found.length].id)

  return (
    <div ref={scope} className="relative">
      <AnimatePresence initial={false}>
        {openBook ? (
          <SwapView key="book" name="book" onLeave={onLeave}>
            <BookNotes
              book={openBook}
              position={`${openAt + 1} of ${found.length}`}
              onBack={() => show(null)}
              onPrevious={() => step(-1)}
              onNext={() => step(1)}
            />
          </SwapView>
        ) : (
          <SwapView key="shelf" name="shelf" onLeave={onLeave}>
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
              <h2 className="font-heading text-[clamp(2.75rem,5vw,4.75rem)] leading-none font-bold [text-shadow:4px_4px_0_var(--color-ink)]">
                The collection
              </h2>
              <div className="mx-1 flex-[0_1_320px]">
                <Label htmlFor="find" className="mb-2">
                  Find a project
                </Label>
                <Input
                  id="find"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Name or type"
                  autoComplete="off"
                />
              </div>
            </div>

            <ToggleGroup
              aria-label="Filter by type"
              className="mx-1 mt-7"
              value={[type]}
              onValueChange={([next]) => setType(next ?? ALL)}
            >
              {types.map((option) => (
                <ToggleGroupItem key={option} value={option}>
                  {option}{" "}
                  {option === ALL
                    ? projects.length
                    : projects.filter((project) => project.type === option)
                        .length}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>

            <p className="mt-5.5 min-h-[1.5em]" aria-live="polite">
              {statusText(filtering, found.length)}
            </p>

            <div className="mx-1 mt-3.5 border-t-6 border-pale-oak bg-oak p-3.5 pb-6.5 shadow-pixel">
              <div className="shelf-frame">
                <div className="shelf" role="list" aria-label="Projects">
                  {spots.map((spot, i) =>
                    spot.kind === "pile" ? (
                      <div key={i} className="pile">
                        {spot.books.map((book) => (
                          <div key={book.id} role="listitem">
                            <Book
                              book={book}
                              match={
                                filtering ? found.includes(book) : undefined
                              }
                              onOpen={() => show(book.id)}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div key={i} className="deco" aria-hidden="true">
                        {spot.images.map((image) => (
                          <img
                            key={image.src}
                            src={image.src}
                            alt=""
                            className="pixelated"
                            style={{
                              width: `calc(var(--b) * ${image.width})`,
                              height: `calc(var(--b) * ${image.height})`,
                            }}
                          />
                        ))}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </SwapView>
        )}
      </AnimatePresence>
    </div>
  )
}
