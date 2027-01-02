# Site content

Content carried over from the old React site and CV, as source material for the redesign. Project order matches the old site. Images are in `src/assets/imgs/`, and none of them ship until a page imports them.

## Basics

- **Name:** Dom Grad (Dominik Grad)
- **Tagline:** I like to build cool shit for the web that makes a difference to people.
- **Live URL:** https://xkr9.github.io/dev/
- **Email:** dominikgrad47@gmail.com
- **GitHub:** https://github.com/xKr9
- **LinkedIn:** https://www.linkedin.com/in/dominik-grad
- **Twitter/X:** https://twitter.com/dGrad47
- **CV:** `src/assets/DominikGradCV.pdf`
- **Old sections:** About, Projects, Contact, plus a Resume download
- **Old look:** dark, accent `#d90368`, secondary `#b0cdf1`, text `#e5e7eb`, Nunito Sans and Outfit

## About

Hey there! I'm a Software Engineer who graduated from the University of Exeter, juggling a full-time software engineering role throughout my studies. Now, I'm a digital nomad, coding my way around the world, making connections, and constantly learning. When I'm not diving into code, you might catch me training calisthenics or trying out new recipes!

I'm passionate about freelancing, building dynamic websites and web apps, and always on the lookout for new opportunities. If you'd like to chat—whether about tech or your latest passion—let's grab a coffee! ☕️

## Contact

**Want to chat?** Want to reach out? Whether you've got a burning question, a brilliant idea, or just want to say hi, I'm all ears!

## Experience

> TODO: check this is current. It was in the old code but not shown on the page, and the CV gives Hatless Studios as one role: Co-Head of Tech, May 2020 to present.

### Head of Tech, Hatless Studios

August 2022 to Present

- Delivered workshops to upskill team members, facilitating their professional growth and technical proficiency, and actively involved in optimizing interview processes to attract and onboard high-quality candidates.
- Consistently delivered quality work on time and within budget, earning a reputation as a dependable and trustworthy team member.
- Promoted to Head of Tech after just 1.5 years at the company, overseeing project management and ensuring all technical requirements were met.

### Software Engineer, CoreBlue Ltd

August 2021 to August 2022

- Developed multiple extensive REST APIs using Laravel, showcasing expertise in backend development.
- Collaborated closely with senior team members to enhance frontend fundamentals and effectively incorporate them into projects, resulting better user experience and increased efficiency.
- Demonstrated leadership by taking innotative in sprint planning as well as providing mentorship to new employees

### Software Engineer, Hatless Studios

May 2020 to August 2021

- Engaged in brainstorming sessions, offering creative ideas for UI/UX improvements that resonated with the team and led to enhanced user engagement.
- Adapted quickly to changing project requirements and priorities, showcasing my flexibility and willingness to contribute wherever needed in a dynamic development environment
- Gained hands-on experience with various frontend technologies, including HTML, CSS, JavaScript and Vue, which enabled me to build interactive and dynamic user interfaces.

## Education

BSc Computer Science, University of Exeter. 2:1, May 2023.

## Skills (from the CV)

- **Languages:** JavaScript, TypeScript, Python, PHP
- **Frameworks:** React, Vue, Tailwind, HTML, CSS, Laravel, NextJS, Nuxt, Jest, Vitest, Playwright, Cypress, Testing Library
- **Tools and databases:** Git, Postman, AWS, GraphQL, Jira, Docker, PostgreSQL, MySQL, Linux

## Projects

### Clearooms

A web application for booking desks and meeting rooms.

**Tech:** Vue, Laravel, Tailwind, PHP, JavaScript, CSS, HTML, AWS, Laravel Herd, PostgreSQL, GitHub Actions, Grafana, Prometheus, S3, SES, Google Calendar API, Outlook Calendar API, Websockets

**Image:** `CLEAROOMS_IMG.jpg`

**Features:**

- Room booking feature that lets users reserve multiple linked rooms, making it ideal for events needing adjacent spaces. Rooms can be connected in clusters (like A to B, and B to C), with an algorithm I designed to prevent gaps in linked bookings, ensuring a smooth experience for users. The feature also integrates smoothly with platforms like Google and Outlook, allowing users to sync their bookings across their preferred calendar services.
- Optimised core platform functionality by identifying and resolving performance bottlenecks in critical database queries. Refactored frontend architecture to reduce error-prone logic, implementing cleaner component patterns and improving overall reliability and maintainability.
- Developed a seamless in-platform support system enabling users to report issues directly. Engineered an email reply integration that allows users to respond to support threads from their inbox, with replies automatically synced and visible on the platform—enhancing user experience and support team efficiency.
- Led the development of a customisable public booking widget for organisations, enabling external users to reserve desks and meeting rooms. The widget includes advanced features such as pre-booking flows similar to Ticketmaster, integrated payment handling, and dynamic layout options to suit various branding and use-case requirements.

### Highway marker locator

A web application to pinpoint highway markers on a map to accurately locate them for maintenance.

**Tech:** React, TypeScript, Tailwind, Google Maps API, HTML, CSS

**Image:** `POSTTAG_MARKERS.jpg`

**Features:**

- Built a custom web application that visualizes highway intersection data using the Google Maps API. Users can view accurate, real-time map displays with existing marker data, allowing them to visually identify and verify the location of highway points.
- Developed an intuitive feature that allows authenticated users to place new markers directly on the map, populating missing intersection data. Each new submission is linked to a live backend API, enabling immediate updates to the central database with minimal friction.
- Introduced a user review and rating system for each marker, enabling crowdsourced validation of marker accuracy. This mechanism helps ensure data quality over time by promoting consensus on correct locations and flagging potentially incorrect submissions.
- Developed a clean, user-friendly interface that supports searching for markers by name or geographic location. This feature streamlines the data enrichment process by helping users quickly locate and update specific intersections without needing to manually browse the map.

### Primary Languages Network

A space-themed language learning platform that makes learning fun and interactive! Teachers are able to set weekly games and challenges for their students in which the students can practise their writing, listening and reading skills.

**Featured on the old site:** yes

**Tech:** Vue, Django, MySQL, Tailwind, JavaScript, CSS, HTML, Python, Django Rest Framework

**Image:** `PLN_IMG.png`

**Features:**

- Built a suite of writing, listening, and reading-based games that teachers can assign on a weekly basis. These activities are designed to reinforce key vocabulary and grammar topics through engaging, game-like mechanics, helping students develop core language skills in a playful, structured environment.
- Designed and implemented a badge-based reward system to incentivise continued learning. Students earn bronze, silver, and gold badges as they progress through themed content areas such as "Animals" or "Food." Badges are visually displayed on student profiles, encouraging friendly competition and ongoing motivation
- Created a comprehensive dashboard empowering teachers with full administrative control. Features include the ability to assign weekly games, manage individual students or entire classes, preview activities to ensure curriculum alignment, and perform time-saving bulk actions such as importing/exporting student data or resetting assignments.

**Role (CV):** Frontend Developer

**Overview:** Planet Languages is a web app for the Primary Languages Network (PLN): a space-themed language learning app for children, with games covering listening, reading and writing.

**Results (CV):**

- Led frontend development, launching to over 70 schools and 5000+ active users
- Platform recognised in the Language Trends Survey alongside Duolingo
- Migrated the frontend from Vue 2 to Vue 3, for a 28% faster build time

**Detail (old project page):**

- **Reading Rocketship:** pick the correct translation from a set of words; correct answers push a rocket up until it launches
- **Writing Wormhole:** build a sentence in order from foreign words; partial guesses are highlighted but cost score
- **Lunar Listening:** play audio clips and match them to translations; wrong guesses cost score
- **Teacher classroom view:** preview all classes in the school, add students manually or by CSV, edit classrooms, export student passwords to a printable PDF, preview badges, see the week's correct/incorrect answers, playtest games
- **Achievement badges:** points system, student profile page (total and weekly points), unlock animations, locked/unlocked previews, bronze/silver/gold progression

**Extra tech:** Pinia, Vite, Vitest, Vue Test Utils

**More images:** `src/assets/imgs/pln/img1.png` to `img6.png`

### A.M.A Selections

Luxurious holiday booking application offering a wide range of privately owned luxuary villas in Europe.

**Featured on the old site:** yes

**Tech:** React, JavaScript, NextJS, Tailwind, PHP, Laravel, PostgreSQL, GraphQL, Github Actions

**Image:** `AMA_IMG.png`

**Features:**

- Developed a multi-step booking system covering the full lifecycle—from a guest submitting a booking request, to admin review and approval, to final guest confirmation. This process includes dynamic availability checks, messaging integration, and status management, ensuring a clear and reliable experience for both users and staff.
- Designed a user-friendly dashboard that enables guests to manage upcoming and past bookings, securely view and download invoices, and update personal details. This feature empowers users with full visibility into their travel plans and simplifies post-booking interactions.
- Prioritised mobile responsiveness across the entire platform to deliver a smooth, high-end user experience on all devices. Implemented adaptive layouts, touch-friendly UI components, and performance optimisations to support on-the-go browsing and booking, especially for a luxury market accustomed to premium digital standards.

**Role (CV):** Fullstack Developer

**Overview:** A leading luxury holiday villa rental platform with curated experiences across France, Italy and Spain, offering the top 1% of verified homes in Europe's most sought-after destinations.

**Detail (old project page and CV):**

- Led mobile development and tested across screen sizes
- Tool for admins to create customised booking flows
- Booking notifications by email and in the platform
- Guests can add or change amenities on a booking
- Secure payments through Stripe
- User dashboard with bookings and direct communication with administrators

**Extra tech:** Stripe, Laravel Cashier, Laravel Socialite, Redis, Docker, AWS, Sentry

### Hatless Website Redesign

A collaborative project with the internal design team to redesign the Hatless website.

**Featured on the old site:** yes

**Tech:** Vue, Nuxt, Tailwind, Strapi, JavaScript, HTML, CSS, Figma

**Image:** `HATLESS_IMG.png`

**Features:**

- Leveraged the power of Nuxt.js 3 and server-side rendering to enhance SEO performance across key metrics, resulting in higher search engine rankings and a noticeable uptick in organic traffic.
- Implemented performance optimisations, SEO best practices, and user-centric design improvements that led to a 57% surge in website traffic. This directly contributed to greater brand visibility and an increase in inbound project leads.
- Worked closely with the design team to translate Figma mockups into a clean, modern, and fully responsive interface. Ensured the visual identity was consistent across the site while enhancing usability on both desktop and mobile devices.

**Role (CV):** Fullstack Developer

**Overview:** Modernised the public-facing company website in close collaboration with UI/UX designers, improving navigation, responsiveness and visual appeal.

**Results (CV):** SEO performance up over 12% across all metrics; website traffic up 57%.

**Extra tech:** PartyTown

### Pragma Holis

A web application for businesses to generate an overview of their strengths and weaknesses.

**Tech:** React, TypeScript, Tailwind, HTML2Canvas, JSPDF, Typeform

**Image:** `PRAGMA_IMG.jpg`

**Features:**

- Integrated the Typeform API to allow users to complete structured questionnaires that feed directly into a custom-built report generation engine. This seamless flow ensures accurate data capture and enhances the user experience with a professional and interactive survey interface.
- Engineered a dynamic report creation system that processes user responses and generates visualised insights in real time. Users can export their results as downloadable PDFs or email the report directly from the interface—powered by html2canvas and jsPDF for fast and visually consistent exports.
- Built a comprehensive admin panel where administrators can manage user data, preview individual reports for quality assurance, and perform bulk actions such as exporting datasets or adding new users. This enables alignment with internal business goals while streamlining operations.

### Case Management Platform

Platform for simplifying the home-buying process by conducting comprehensive checks on land registry, water company data, hazards, and more.

**Tech:** React, Tailwind, Django, React Query, TypeScript, Django Rest Framework, HTML, CSS

**Image:** `MATRIX2_IMG.png`

**Role (CV):** Frontend Developer

**Results (CV):**

- Streamlined frontend development, catching up from two sprints behind
- Overhauled the testing infrastructure, reducing reported bugs by 39%

**Extra tech:** Vitest, Testing Library, Cypress

> TODO: the old feature text was cut off: "Extensive assessment report that evaluates".

### Quidland

Decentralised web application allowing service providers to offer their services and customers to book them by registering e-wallets.

**Tech:** React, JavaScript, Laravel, Tailwind, PHP, MangoPay, Web 3, Decentralised Web

**Image:** `QUIDLAND_IMG.png`

**Features:**

- Built a robust e-wallet feature allowing users to deposit, withdraw, and transfer funds seamlessly within the platform. This system ensures transactional integrity while giving users full control over their financial interactions.
- Integrated the MangoPay API to handle complex payment scenarios, including escrow, payouts, and multi-party transactions. This enabled secure and compliant payment handling between service providers and customers, with built-in fraud protection and KYC/AML support.
- Designed and implemented a clean, responsive user interface that simplifies the service discovery and booking process. Customers can browse offerings, check availability, and confirm bookings with minimal friction—resulting in a smoother user journey and increased conversion rates.
- Developed an analytics dashboard offering service providers real-time insights into their performance. Visual breakdowns of earnings, booking trends, and service popularity empower providers to make informed business decisions and optimise their offerings.

### PostTag PAYG Dashboard

Built a robust internal dashboard for PostTag clients to manage their Pay-As-You-Go (PAYG) transactions, monitor data usage, and maintain control over spending—designed to provide transparency, automation, and ease of use.

**Tech:** React, JavaScript, Tailwind, MaterialUI, TypeScript, PAYG, 3rd Party API, HTML, CSS, ReCharts, Data Visualisation

**Image:** `POSTTAG_IMG.png`

**Features:**

- Implemented a seamless transaction system enabling users to register, top up their accounts, and make PAYG payments directly through the platform. This system ensures secure and efficient management of microtransactions without manual intervention.
- Developed dynamic visual dashboards that display key metrics such as API usage, account balance, and historical spending trends. These insights help clients make data-driven decisions and maintain tight control over their usage costs.
- Built a feature to generate downloadable, print-ready invoices based on user transactions. Users can easily access and export their billing history for accounting or audit purposes, reducing support overhead.
- Implemented advanced admin tools to manage referrals, oversee user accounts, adjust credits, and monitor usage across the platform. These features enable internal teams to operate efficiently and support clients with greater flexibility.

### PostTag Dashboard

An internal dashboard for PostTag to manage their clients.

**Tech:** React, JavaScript, Tailwind, MaterialUI

**Image:** `POSTTAG_IMG.png`

**Features:**

- Dashbaord that provides data visualisation statistics on API usage, data usage, and more.

### Student Art Platform

Web platform for film students to share their work and connect with other students and industry professionals.

**Tech:** React, TypeScript, Tailwind, Firebase, HTML, CSS

**Image:** `SCREEN_DM.png`

**Features:**

- Collaborated with desginers to develop a proof of concept for the platform, which was used to secure funding for the project.

**Extra tech:** Firestore

> TODO: the old project page's overview and contributions were copied from other projects, so they are left out.

### Carbon Footprint Calculator

Web application designed to calculate the carbon footprint for projects, on a small scale project-by-project basis

**Tech:** React, TypeScript, Tailwind, RadixUI

**Image:** `KURB.png`

**Features:**

- Multi-step form that guides users through the process of calculating their carbon footprint.
- Integrated dynamic selection that weighs different factors depending on the previous selections, ensuring accurate results.

### Global Tint

A web application for offering the sale of window tinting products and services.

**Tech:** React, JavaScript, Laravel, PHP, CSS

**Image:** `GLOBAL_TINT.png`

### gotLearning

Student-centered hub for seamless teacher-student communication about classwork and assignments.

**Tech:** Vue, JavaScript, Django, Python

**Image:** `GOT_IMG.png`

**Features:**

- Integrated a calendar feature that allows teachers to schedule and share upcoming events, assignments, and exams with students.
- Conversation feature helping students to communicate with teachers and other students about classwork, assignments, and more.

### Ultraleap

Hand tracking and haptics powers intuitive, touchless gesture control in AR/VR,

**Tech:** React, Redux, TypeScript, AR, Ulraleap

**Image:** `ULTRALEAP_IMG.jpg`

**Features:**

- Integrated Ultraleap's hand tracking and haptics technology to enable touchless gesture control in AR/VR applications.
- Developed a user-friendly survey with the touchless gesture control feature, allowing users to interact with the survey without touching the screen.

**Overview:** Led development using Ultraleap's TouchFree technology: a flat-screen kiosk where a camera tracks hand movements, so users click and swipe in mid-air. Staff, students and the public use it to take a survey from the University Sustainability Team, which also gives Ultraleap insight into how people interact with their technology.

**Extra tech:** Node

### API usage platform

**Tech:** React, JavaScript, Material UI

**Image:** `TAXI_APP.png`

> TODO: the old description was copied from Global Tint ("sale of window tinting products and services"). Needs a real one.

### Student support platform

**Tech:** React, TypeScript, Tailwind, PrimeReact, Django, Python

**Image:** `BEACON_IMG.jpg`

> TODO: the old description was copied from Global Tint ("sale of window tinting products and services"). Needs a real one.
