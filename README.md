# Sejal Morghade — Developer Portfolio

A personal developer portfolio built with **React and Vite**, showcasing my technical skills, selected projects, internship experience, education, and contact information.

The portfolio features an editorial-inspired design, smooth scrolling, subtle animations, and a responsive layout.

---

## Overview

This portfolio is designed to present my development journey, technical capabilities, and practical project experience in one place.

It includes:

- An introduction and professional profile.
- About section highlighting my background and interests.
- Technical skills and technologies.
- Featured projects with descriptions, technology stacks, live demos, and GitHub repositories.
- An archive of additional projects.
- Internship and professional experience.
- Educational background.
- Contact information and social links.

---

## Tech Stack

| Category          | Technologies         |
| ----------------- | -------------------- |
| Frontend          | React 18, JavaScript |
| Build Tool        | Vite 6               |
| Styling           | CSS3, Modular CSS    |
| Animations        | Framer Motion, GSAP  |
| Smooth Scrolling  | Lenis                |
| Icons             | Lucide React         |
| Development Tools | npm, Git, GitHub     |

### Design & Typography

- **Fonts:** Plus Jakarta Sans, Inter, JetBrains Mono
- Editorial-inspired visual design.
- Responsive layouts.
- Component-based styling.
- Consistent typography and visual hierarchy.

---

## Key Features

### 1. Personal Introduction

A hero section presenting my name, developer profile, and professional introduction.

### 2. About Me

An overview of my background, interests, and development journey.

### 3. Technical Skills

A structured presentation of my technical skills and development technologies.

### 4. Featured Projects

Detailed showcases of selected projects, including:

- Project descriptions.
- Technology stacks.
- Project screenshots.
- Live project links.
- GitHub repository links.

### 5. Project Archive

A collection of additional projects demonstrating my frontend development practice and experience.

### 6. Experience & Education

Sections highlighting internship experience and academic qualifications.

### 7. Contact Section

Provides direct contact through email and links to professional profiles and other relevant resources.

### 8. Animations & Interactions

- Scroll-based reveal animations using Framer Motion.
- GSAP-powered hero parallax effects on supported desktop screens.
- Smooth scrolling using Lenis.
- Scroll progress indicator.
- Reduced-motion support for accessibility.

---

## Project Structure

```text
Portfolio/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   │   ├── profile.jpg
│   │   ├── DaanManch.png
│   │   ├── WallPalette.png
│   │   └── SEJAL MORGHADE_MERN_resume.pdf
│   │
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── EditorialHeading.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── ScrollProgress.jsx
│   │   └── Skills.jsx
│   │
│   ├── data/
│   │   └── portfolioData.js
│   │
│   ├── hooks/
│   │   ├── useLenis.js
│   │   └── useReveal.js
│   │
│   ├── styles/
│   │   ├── About.css
│   │   ├── Bento.css
│   │   ├── Contact.css
│   │   ├── Education.css
│   │   ├── Experience.css
│   │   ├── Footer.css
│   │   ├── Hero.css
│   │   ├── Navbar.css
│   │   ├── Projects.css
│   │   ├── Skills.css
│   │   └── global.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sejalmorghade/Sejal-Developer-Portfolio.git
```

### 2. Navigate to the Project Directory

```bash
cd Sejal-Developer-Portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the portfolio.

---

## Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The generated production files are stored in the `dist/` directory.

---

## Customization

Portfolio content is centrally managed through:

```text
src/data/portfolioData.js
```

This file contains the portfolio information, including profile details, skills, projects, experience, education, and contact-related data.

Individual components and their corresponding CSS files can be modified to customize the layout, styling, and interactions.

---

## Accessibility & Performance

- Semantic HTML structure and landmarks.
- Accessible section labels and navigation.
- Reduced-motion preferences supported.
- Optimized production build through Vite.
- Modular component architecture for maintainability.

---

## Author

**Sejal Morghade**

- GitHub: [@sejalmorghade](https://github.com/sejalmorghade)
- LinkedIn: [Sejal Morghade](https://www.linkedin.com/in/Sejal-Morghade/)

---

## License

This project is developed as a personal portfolio. All rights reserved unless otherwise stated.
