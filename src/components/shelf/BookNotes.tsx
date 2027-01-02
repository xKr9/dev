import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import type { ShelfBook } from "./arrange"

interface Props {
  book: ShelfBook
  /** Read out when moving between books, e.g. "2 of 24" */
  position: string
  onBack: () => void
  onPrevious: () => void
  onNext: () => void
}

const heading = "font-label text-[2.125rem] leading-[1.1] text-wine"

function SkipIcon({ flipped = false }: { flipped?: boolean }) {
  return (
    <svg
      viewBox="0 0 6 5"
      className={flipped ? "h-5 w-6 -scale-x-100" : "h-5 w-6"}
      shapeRendering="crispEdges"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5 0h1v5H5zM0 0h1v5H0zM1 1h1v3H1zM2 2h1v1H2z" />
    </svg>
  )
}

export default function BookNotes({
  book,
  position,
  onBack,
  onPrevious,
  onNext,
}: Props) {
  const { project } = book

  return (
    <div className="pb-5">
      <p className="sr-only" aria-live="polite">
        {project.title}, book {position}
      </p>

      <div
        data-part="extra"
        className="flex flex-wrap items-center justify-between gap-3 p-1"
      >
        <Button onClick={onBack}>Back to the shelf</Button>
        <div className="flex gap-3 md:gap-4.5">
          <Button
            variant="secondary"
            size="icon"
            className="max-md:w-11"
            aria-label="Previous project"
            onClick={onPrevious}
          >
            <SkipIcon flipped />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="max-md:w-11"
            aria-label="Next project"
            onClick={onNext}
          >
            <SkipIcon />
          </Button>
        </div>
      </div>

      <article className="relative mx-1 mt-8.5 mb-7.5 p-3.5 pt-4.5 pb-5.5">
        <div
          data-part="cover"
          className="absolute inset-0 origin-top-left border-t-4 shadow-[0_-4px_0_var(--color-ink),0_4px_0_var(--color-ink),-4px_0_0_var(--color-ink),4px_0_0_var(--color-ink),12px_16px_0_rgb(13_8_36/0.55)]"
          style={{ background: book.cover, borderColor: book.edge }}
        />
        <span
          data-part="extra"
          className="ribbon right-15 -bottom-8.5 h-15 w-7.5 border-r-6 border-honey bg-butter"
          aria-hidden="true"
        />
        <div
          data-part="pages"
          className="relative flex flex-wrap bg-cream leading-[1.6] paper shadow-[0_4px_0_var(--color-lilac),0_8px_0_var(--color-cream),0_12px_0_var(--color-haze)]"
        >
          <div
            data-part="left"
            className="page-left page-plain min-w-0 flex-[1_1_360px] origin-right px-[clamp(22px,3.6vw,52px)] py-[clamp(28px,4vw,54px)]"
          >
            <h2
              data-part="title"
              tabIndex={-1}
              className="font-label text-[clamp(3.5rem,6vw,5.75rem)] leading-none wrap-break-word text-ink"
            >
              {project.title}
            </h2>
            <p className="mt-4.5 max-w-[32em] text-[1.5625rem] leading-normal">
              {project.about}
            </p>
            <h3 className={`mt-9 ${heading}`}>Stack</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {project.stack.map((name) => (
                <li key={name} className="flex">
                  <Badge>{name}</Badge>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-part="right"
            className="page-right page-plain min-w-0 flex-[1.25_1_460px] origin-left px-[clamp(22px,3.8vw,56px)] pt-[clamp(28px,4vw,54px)] pb-[clamp(34px,4.4vw,60px)]"
          >
            <h3 className={heading}>My contributions</h3>
            <ul className="mt-5 grid max-w-[35em] list-[square] gap-4 pl-6 marker:text-magenta">
              {project.contributions.map((text) => (
                <li key={text} className="pl-1.5 text-pretty">
                  {text}
                </li>
              ))}
            </ul>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "accent",
                  size: "lg",
                  className: "mx-1 mt-10 mb-1",
                })}
              >
                See it for yourself
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}
