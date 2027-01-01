import { useState } from "react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config"
import { getConsent, setConsent } from "@/lib/analytics"

// Render with client:only="react" — consent is read from document.cookie
export default function CookieBanner() {
  const [visible, setVisible] = useState(() => getConsent() === null)

  if (!visible) return null

  const respond = (accepted: boolean) => {
    setConsent(accepted)
    setVisible(false)
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t bg-background p-4">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 text-sm sm:flex-row">
        <p className="text-muted-foreground">
          We use cookies to improve your experience. See our{" "}
          <a
            href={siteConfig.cookiePolicyUrl}
            className="text-foreground underline underline-offset-4"
          >
            cookie policy
          </a>
          .
        </p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => respond(false)}>
            Decline
          </Button>
          <Button onClick={() => respond(true)}>Accept</Button>
        </div>
      </div>
    </div>
  )
}
