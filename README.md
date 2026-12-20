# Quest Log

Quest Log is my personal portfolio, a place where I document my journey as a developer, showcase projects, experiment with ideas and keep track of everything I build along the way.

The portfolio treats every project, experiment and lesson as another quest completed on my journey through software engineering and life.

---

## Live Website

**Portfolio:** https://quest-log-krishitha.vercel.app/
**Version:** 1.0.2

---

## Preview

<img width="500" height="250" alt="image" src="https://github.com/user-attachments/assets/8206fd1d-c5cc-41c7-993f-2ca704256d26" />


---

## Features

- Interactive terminal-inspired landing page
- Playable Velocity 3D racing game embedded on the home page
- Real-time notification center
- Project showcase with detailed descriptions, including a Big Data & Data Engineering section
- Developer journal documenting experiments and learning
- About page highlighting my journey and interests
- Contact links at the end of the About page
- Smooth animations and micro-interactions
- Dark, minimalist aesthetic inspired by terminals and RPG interfaces

---

## Built With

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- React Icons
- Three.js and Vite for Velocity
- Nodemailer
- Vercel

---

## Project Structure

```text
quest-log/
├── games/
│   └── velocity/          # Velocity game source
├── public/
│   └── velocity/          # Generated game build (gitignored)
│
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── api/
│   │   ├── journal/
│   │   ├── projects/
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   └── components/
│       ├── ContactForm.tsx
│       ├── DataEngineeringSection.tsx
│       ├── Footer.tsx
│       ├── NavBar.tsx
│       ├── NotificationCenter.tsx
│       ├── PageHeader.tsx
│       └── Terminal.tsx
│
├── package.json
├── tsconfig.json
└── README.md
```

---

## Getting Started

Clone the repository

```bash
git clone https://github.com/krista9669/quest-log.git
```

Move into the project

```bash
cd quest-log
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

The development and production scripts build Velocity into `public/velocity` automatically. On the home page, scroll to the embedded game, choose a car and circuit, then use **W/A/S/D**, the arrow keys, and **Space** to drive and drift.

Use the links in the About page’s **Get in touch** section to reach me by email, GitHub, or LinkedIn.

---

## Current Quests

- Improve responsiveness across all screen sizes
- Add project case studies
- Include project screenshots
- Introduce accessibility improvements
- Optimize performance
- Continue documenting new projects and experiments

---

## Future Roadmap

### Quest Log v2.1

- Fully responsive layout
- Rich project case studies
- Better mobile experience
- Accessibility enhancements
- Performance optimizations

### Beyond v2.1

- Interactive developer timeline
- Achievement system
- Dynamic statistics dashboard
- Searchable journal
- Theme customization
- More experiments and side quests

---

## Connect

- **Portfolio:** https://quest-log-krishitha.vercel.app/
- **GitHub:** https://github.com/krista9669
- **LinkedIn:** https://linkedin.com/in/krishitha-k

---

Made with curiosity, coffee and countless late-night debugging sessions.
