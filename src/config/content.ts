import cv from "@/assets/DominikGradCV.pdf?url"

interface ContactLink {
  label: string
  href: string
  /** Saves the file under this name instead of opening a page */
  download?: string
}

export interface Song {
  title: string
  artist: string
  /** The part after watch?v= in the link */
  youtube: string
}

interface Note {
  title: string
  text: string
  /** Adds a play button */
  song?: Song
}

interface Skill {
  /** One of the hand-drawn icons */
  icon: "code" | "pencil" | "book" | "idea" | "mug" | "checklist"
  title: string
  text: string
}

/*
 * All the words on the home page. Anything in [brackets] is a placeholder.
 * Projects live in projects.ts. Real details to draw on are in SITE_CONTENT.md.
 */
export const content = {
  brand: "mixtape",
  hero: {
    title: "Hey there!",
    intro:
      "I’m Dominik Grad, a software engineer that likes to build products which help your day to day!",
    cta: "Browse the shelf",
  },
  about: {
    title: "About me",
    paragraphs: [
      "By day I work as a software engineer. My evenings are filled with tinkering on side projects.",
      "I got started because I wanted to make things, but I was no good with my hands, so I had to settle for the virtual kind.",
    ],
    notes: [
      { title: "Currently", text: "Upskilling on cybersecurity" },
      {
        title: "Listening to",
        text: "Nujabes",
        song: {
          title: "Aruarian Dance",
          artist: "Nujabes",
          youtube: "qYcoJpqCha4",
        },
      },
      { title: "Reading", text: "The King in Yellow" },
      { title: "Drinking", text: "Matcha" },
    ] satisfies Note[],
  },
  skills: {
    title: "What I do",
    intro: "The short version.",
    items: [
      {
        icon: "code",
        title: "Full-stack engineering",
        text: "I build both ends of an app, and design the architecture and workflows that hold it together.",
      },
      {
        icon: "idea",
        title: "AI workflows",
        text: "I set up AI workflows and keep tuning them, so they save time instead of adding steps.",
      },
      {
        icon: "mug",
        title: "Working with people",
        text: "I’m easy to work with. I find out what the real problem is, then guide the team to the right solution.",
      },
      {
        icon: "checklist",
        title: "Planning and mentoring",
        text: "I plan the work, set the schedule, give clear direction and help people grow.",
      },
    ] satisfies Skill[],
    learning: {
      title: "Learning next",
      text: "Enough Japanese to hold a conversation.",
    },
  },
  contact: {
    title: ["Last stop,", "come say hi"],
    intro:
      "Pick a drink from the machine. Email’s the quickest way to reach me, and the last one’s my CV.",
    machine: "Cold drinks",
    // Exactly four, in the order the cans are drawn
    links: [
      { label: "Email", href: "mailto:dominikgrad47@gmail.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/dominik-grad" },
      { label: "GitHub", href: "https://github.com/xKr9" },
      { label: "My CV", href: cv, download: "Dominik-Grad-CV.pdf" },
    ] satisfies ContactLink[],
  },
}
