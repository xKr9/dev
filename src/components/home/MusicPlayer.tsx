import { useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card"
import type { Song } from "@/config/content"

function Icon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 5 5"
      className="size-4"
      shapeRendering="crispEdges"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  )
}

const PLAY = "M1 0h1v5H1zM2 1h1v3H2zM3 2h1v1H3z"
const STOP = "M0 0h5v5H0z"
const CLOSE =
  "M0 0h1v1H0zM4 0h1v1H4zM1 1h1v1H1zM3 1h1v1H3zM2 2h1v1H2zM1 3h1v1H1zM3 3h1v1H3zM0 4h1v1H0zM4 4h1v1H4z"

/** A play button that opens a small YouTube player in the corner of the page */
export default function MusicPlayer({ song }: { song: Song }) {
  const [playing, setPlaying] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  const close = () => {
    setPlaying(false)
    toggle.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <Button
        ref={toggle}
        size="sm"
        className="mx-1 mt-3 mb-1"
        onClick={() => setPlaying(!playing)}
      >
        <Icon path={playing ? STOP : PLAY} />
        <span>
          {playing ? "Stop" : "Play"}
          <span className="sr-only">
            {" "}
            {song.title} by {song.artist}
          </span>
        </span>
      </Button>

      {playing &&
        createPortal(
          <Card
            role="region"
            aria-label="Music player"
            className="fixed right-5 bottom-5 z-40 w-78 gap-3 p-3"
          >
            <div className="flex items-center justify-between gap-3 pl-1">
              <div>
                <CardTitle>{song.title}</CardTitle>
                <CardDescription>{song.artist}</CardDescription>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-wine hover:bg-vanilla"
                aria-label="Close the music player"
                onClick={close}
              >
                <Icon path={CLOSE} />
              </Button>
            </div>
            {/* Nothing is loaded from YouTube until someone presses play.
                It asks for players to be at least 200px tall. */}
            <CardContent>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${song.youtube}?autoplay=1&playsinline=1&rel=0`}
                title={`${song.title} by ${song.artist} on YouTube`}
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="block h-50 w-full bg-ink"
              />
            </CardContent>
          </Card>,
          document.body
        )}
    </>
  )
}
