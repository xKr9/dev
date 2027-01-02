export interface Project {
  title: string
  /** Shown on the spine and used for the filters. Seven letters at most. */
  type: string
  /** What it was, in two or three sentences */
  about: string
  stack: string[]
  /** One bullet point each */
  contributions: string[]
  /** Leave out to hide the "See it for yourself" button */
  link?: string
}

/** Used for anything a project below leaves out */
const placeholder = {
  about: "[What it was and who it was for, in a sentence or two.]",
  contributions: ["[What you built, led or improved]"],
}

type Entry = Omit<Project, keyof typeof placeholder> & Partial<Project>

/*
 * One entry per book. Add, remove or reorder freely: the shelf lays itself out.
 * SITE_CONTENT.md has older, longer notes on each one.
 */
const entries: Entry[] = [
  {
    title: "Clearooms",
    type: "Booking",
    about:
      "Software for booking hot desks, meeting rooms and parking, used by organisations in 29 countries. People book on the web, in Microsoft Teams or in the phone app, and meeting rooms sync with their calendars.",
    stack: [
      "Vue",
      "JavaScript",
      "Tailwind",
      "Laravel",
      "PHP",
      "PostgreSQL",
      "WebSockets",
      "AWS",
      "GitHub Actions",
      "Grafana",
      "Prometheus",
      "Google Calendar API",
      "Outlook Calendar API",
    ],
    contributions: [
      "Engineered linked room bookings, letting customers reserve several rooms in one go, backed by validation logic that checks availability across every room.",
      "Built Openspaces, a standalone product that turns customers’ unused desks and rooms into income. Organisations publish their spaces through a widget on their own website, with payments, invoicing and approvals built in.",
      "Created a ticketing system where people raise issues in the app and reply by email, making support easier for customers and more efficient for the team.",
      "Optimised database queries and frontend performance, making the whole platform faster and more reliable.",
      "Integrated a third-party provider to link every desk to its own QR code, making booking quicker and simpler.",
      "Overhauled the billing system, moving it from rate-based to feature-based charging.",
    ],
    link: "https://clearooms.com",
  },
  {
    title: "Highway marker locator",
    type: "Tool",
    about:
      "A web app that pinpoints highway markers on a map, so they can be found for maintenance. It also helps fill in the locations that are missing.",
    stack: ["React", "TypeScript", "Tailwind", "Google Maps API"],
    contributions: [
      "Built an interactive map on the Google Maps API, letting users see and verify marker locations in real time.",
      "Designed a quick way for signed-in users to add missing markers, updating the central database instantly through a live API.",
      "Introduced a community review and rating system that keeps the data accurate over time, confirming the right locations and flagging the wrong ones.",
      "Built search by name and location, so users can quickly find and update a marker without trawling the map.",
    ],
  },
  {
    title: "Primary Languages Network",
    type: "School",
    about:
      "Planet Languages, a space-themed app that helps children practise listening, reading and writing in another language. It was recognised in the Language Trends Survey alongside Duolingo.",
    stack: [
      "Vue",
      "Pinia",
      "Vite",
      "JavaScript",
      "Tailwind",
      "Vitest",
      "Vue Test Utils",
      "Python",
      "Django",
      "Django REST Framework",
      "MySQL",
    ],
    contributions: [
      "Led frontend development, launching the platform to over 70 schools and more than 5,000 active users.",
      "Built every game on the platform, turning writing, listening and reading practice into interactive play for children.",
      "Built the teacher dashboards, giving teachers full control to manage students, set games and track progress in one place.",
      "Created a progression system with unique badges to unlock, keeping children motivated as they learn.",
      "Led the migration to Vue 3 and Vite, modernising the codebase and making builds 28% faster.",
    ],
    link: "https://primarylanguages.network/",
  },
  {
    title: "A.M.A Selections",
    type: "Booking",
    about:
      "A booking platform for privately owned luxury villas across Europe, Africa and the Caribbean. A guest sends a request, an admin reviews it, then the guest confirms.",
    stack: [
      "React",
      "Next.js",
      "JavaScript",
      "Tailwind",
      "Laravel",
      "PHP",
      "GraphQL",
      "PostgreSQL",
      "Redis",
      "Stripe",
      "Docker",
      "AWS",
      "Sentry",
      "GitHub Actions",
    ],
    contributions: [
      "Built the full booking journey, from a guest’s first request through admin approval to final confirmation, with availability checks and messaging built in.",
      "Led mobile development, bringing the premium feel guests expect from a luxury brand to every screen size.",
      "Created a tool that lets admins build their own booking flows, tailored to each set of requirements.",
      "Built a guest dashboard that brings trips, invoices and personal details together, with a direct line to the A.M.A team.",
      "Integrated secure Stripe payments, so guests can pay on the platform and get booking updates there and by email.",
    ],
    link: "https://amaselections.com/",
  },
  {
    title: "Hatless Website Redesign",
    type: "Web",
    about:
      "A redesign of the Hatless Studios website, made with the in-house design team. The aim was a site that’s easier to get around, looks better and works on every screen.",
    stack: [
      "Vue",
      "Nuxt 3",
      "JavaScript",
      "Tailwind",
      "Strapi",
      "Partytown",
      "Figma",
    ],
    contributions: [
      "Increased website traffic by 57% through faster pages, SEO best practice and a better user experience, helping bring in more project leads.",
      "Improved SEO performance by over 12% across all metrics, using Nuxt 3 and server-side rendering to climb the search rankings.",
      "Worked closely with the design team to turn Figma mockups into a modern, fully responsive site that feels consistent on desktop and mobile.",
    ],
  },
  {
    title: "Pragma Holis",
    type: "Tool",
    about:
      "A web app that gives businesses an overview of their strengths and weaknesses. They answer a set of questions and get a visual report back.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind",
      "Typeform",
      "html2canvas",
      "jsPDF",
    ],
    contributions: [
      "Built the reporting engine that turns a business’s answers into a visual report in real time, giving it a clear picture of where it stands.",
      "Integrated Typeform to create a professional, interactive survey that feeds answers directly into each report.",
      "Made reports easy to share, with fast, consistent PDF downloads and the option to email them straight from the platform.",
      "Delivered a complete admin panel for managing users, quality-checking reports and handling data in bulk, streamlining day-to-day operations.",
    ],
  },
  {
    title: "Case Management Platform",
    type: "Tool",
    about:
      "A platform that makes buying a home simpler, by running checks on the land registry, water company data, hazards and more.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind",
      "React Query",
      "Vitest",
      "Testing Library",
      "Cypress",
      "Django",
      "Django REST Framework",
    ],
    contributions: [
      "Streamlined the frontend team’s workflow, taking the project from two sprints behind to delivering on time.",
      "Overhauled the testing setup, cutting reported bugs by 39%.",
      "Built multi-step forms that guide users through a detailed assessment, giving an accurate picture of what they need.",
      "Developed the matching that pairs each user with the best fit for their requirements.",
      "Delivered admin tools for managing users and properties in one place.",
    ],
  },
  {
    title: "Quidland",
    type: "Booking",
    about:
      "A decentralised web app where people offer services, and customers book and pay for them with an e-wallet.",
    stack: [
      "React",
      "JavaScript",
      "Tailwind",
      "Laravel",
      "PHP",
      "MangoPay",
      "Web3",
    ],
    contributions: [
      "Built a secure e-wallet that lets users deposit, withdraw and transfer money without leaving the platform, giving them full control of their funds.",
      "Integrated the MangoPay API to handle complex payments, including escrow, payouts and multi-party transactions, with fraud protection and identity checks built in.",
      "Designed and built a clean, responsive booking experience that takes customers from finding a service to confirming it with minimal fuss, increasing conversion rates.",
      "Developed a real-time analytics dashboard that shows providers their earnings, booking trends and most popular services, helping them make better business decisions.",
    ],
  },
  {
    title: "PostTag Dashboards",
    type: "Data",
    about:
      "Two dashboards for PostTag, whose address finder takes UK drivers to the exact front door. One lets clients pay as they go, track their usage and keep an eye on spending. The other is used by PostTag’s own team to manage those clients.",
    stack: [
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind",
      "Material UI",
      "Recharts",
    ],
    contributions: [
      "Built a secure, automated payment system where clients sign up, top up and pay as they go, handling every small transaction without manual work.",
      "Developed visual dashboards that turn API usage, account balance and spending history into clear insights, helping clients keep tight control of their costs.",
      "Created print-ready invoices that clients can download whenever they need them, cutting down on support requests.",
      "Delivered advanced admin tools for managing accounts, referrals, credits and usage, helping PostTag’s team work efficiently and support clients with more flexibility.",
      "Built the data visualisations for PostTag’s internal dashboard, giving the team an at-a-glance view of how clients use the service.",
    ],
    link: "https://posttag.com/",
  },
  {
    title: "Student Art Platform",
    type: "School",
    about:
      "A social media platform made for art students, where they can showcase their projects, share posts and connect with other students and people in the industry.",
    stack: ["React", "TypeScript", "Tailwind", "Firebase", "Firestore"],
    contributions: [
      "Worked closely with designers to turn their ideas into a working proof of concept, which was used to secure funding for the project.",
      "Built project showcases that let students present their work at its best and put it in front of other students and people in the industry.",
      "Developed the core social features, including creating and sharing posts, giving students one place to build a community around their art.",
      "Built the platform on Firestore, a cloud database that scales automatically, so posts and projects had a solid base to grow from beyond the proof of concept.",
    ],
  },
  {
    title: "Carbon Footprint Calculator",
    type: "Tool",
    about:
      "A web app that helps companies work out the carbon footprint of their projects, one at a time, and shows them where they can improve.",
    stack: ["React", "TypeScript", "Tailwind", "Radix UI"],
    contributions: [
      "Built a multi-step form that breaks a complex carbon assessment into short, simple stages, making it easy for companies to complete.",
      "Developed calculations that run on the fly, so companies see their carbon footprint take shape as they answer.",
      "Created smart form logic that weighs each factor differently depending on earlier answers, keeping the results accurate and relevant to each project.",
      "Turned the results into clear areas for improvement, helping companies see where they can reduce their impact.",
      "Used Radix UI and Tailwind to give every step a consistent, accessible design.",
    ],
  },
  {
    title: "Global Tint",
    type: "Web",
    about: "A site for selling window tinting products and services.",
    stack: ["React", "JavaScript", "CSS", "Laravel", "PHP"],
  },
  {
    title: "gotLearning",
    type: "School",
    about:
      "A learning platform for schools that brings classwork, feedback and conversation together. Students get assignments and upload their homework, while teachers give feedback and see how their students are doing.",
    stack: ["Vue", "JavaScript", "Python", "Django"],
    contributions: [
      "Built the assignment workflow, letting teachers set work and students receive it and upload their homework, all in one place.",
      "Developed feedback tools that let teachers respond to each student’s work, helping students understand how they did and what to work on next.",
      "Created performance analysis that turns students’ results into clear insights, helping teachers see who is doing well and who needs more support.",
      "Integrated a shared calendar where teachers schedule events, assignments and exams, so students always know what’s coming up.",
      "Built messaging that connects students with their teachers and each other, making it easy to ask questions and get help with classwork.",
    ],
    link: "https://gotlearning.com/",
  },
  {
    title: "Ultraleap",
    type: "Tool",
    about:
      "A touch-free kiosk at the University of Bristol, with technology from Ultraleap and software by Hatless Studios. A camera tracks your hand, so you click and swipe in mid-air. Staff, students and the public used it to take a survey from the university’s Sustainability Team.",
    stack: ["React", "Redux", "TypeScript", "Node", "Ultraleap TouchFree"],
    contributions: [
      "Led the software development for a complete interactive kiosk, used by staff, students and the public at the university.",
      "Integrated Ultraleap’s TouchFree software to turn hand movements into clicks and swipes, so people can use the whole kiosk without touching the screen.",
      "Built a user-friendly survey around mid-air gestures, making it easy for anyone to walk up and take part.",
      "Gave the university’s Sustainability Team an engaging new way to gather people’s views, while showing Ultraleap how the public interacts with its technology.",
    ],
    link: "https://www.linkedin.com/posts/the-university-of-bristol-faculty-of-science-share-7066773455714541568-e_my/",
  },
  {
    title: "API usage platform",
    type: "Data",
    stack: ["React", "JavaScript", "Material UI"],
  },
  {
    title: "Beacon Support",
    type: "School",
    about:
      "Beacon Support provides specialist support for disabled students in higher education, from mentoring to study skills. This platform gives supporters one place to help their students with documentation and other parts of their support.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind",
      "PrimeReact",
      "Python",
      "Django",
    ],
    contributions: [
      "Built the early stages of the platform, laying the foundations for a service that helps disabled students get the support they need at university.",
      "Developed tools that let supporters help their students with documentation, keeping everything in one place and easy to find.",
      "Worked across the full stack, pairing a React and TypeScript front end with a Python and Django back end to get the first features up and running.",
      "Created a clear, consistent interface with PrimeReact and Tailwind, designed to be easy to use for students and supporters alike.",
    ],
    link: "https://www.beaconsupport.co.uk/students",
  },
]

export const projects: Project[] = entries.map((entry) => ({
  ...placeholder,
  ...entry,
}))
