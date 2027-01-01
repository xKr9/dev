export { cn } from "cn"

/** Prefix a root-relative path with the site's base path, e.g. "/about" -> "/dev/about" */
export function withBase(path: string) {
  return `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`
}

export function formatDate(date: Date | string, locale = "en-GB") {
  return new Date(date).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}
