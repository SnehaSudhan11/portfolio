# Personal Developer Portfolio

A modern, responsive personal developer portfolio built **exclusively with static web technologies**: **HTML5**, **CSS3**, **Vanilla JavaScript**, **Google Fonts**, and **Font Awesome 6**. No frameworks, no build tools, and no backend required—open `index.html` directly in any browser.

## Features

- **Dark & Light Theme Toggle**: Obsidian/deep-navy dark aesthetic by default with purple, blue, and cyan gradient accents, plus a persistent light mode toggle.
- **Glassmorphism & Ambient UI**: Frosted glass cards, animated background gradient orbs, and a subtle technical grid overlay.
- **Sticky Navbar & Scroll-Spy**: Responsive navigation bar with smooth scrolling, reading progress bar, active section highlight, and accessible mobile hamburger menu.
- **Interactive Animations**:
  - Typing effect for developer roles (`prefers-reduced-motion` aware).
  - Scroll-reveal animations and animated stat counters via `IntersectionObserver`.
  - Animated skill proficiency bars with category filtering (`All`, `Frontend`, `Languages`, `Tools & Core`).
  - Filterable project cards with hover previews and a Quick View modal.
- **Timeline & Credentials**: Vertical timeline for internships, freelance work, education, and hackathon achievements, plus certification cards.
- **Contact Form (`mailto:` Fallback)**: Client-side validation with accessible inline feedback, clipboard email copy button, and `mailto:` submission.
- **Working Resume Download**: Includes a placeholder `assets/resume.pdf` ready to be replaced with your own CV.

## Folder Structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── profile-avatar.svg
│   │   ├── project-1.svg
│   │   ├── project-2.svg
│   │   ├── project-3.svg
│   │   ├── project-4.svg
│   │   ├── project-5.svg
│   │   └── project-6.svg
│   └── resume.pdf
└── README.md
```

## Customization Guide

1. **Personal Details**: Open `index.html` and customize Sneha Sudhan's bio text, social URLs, education/experience items, and `snehasudhan2006@gmail.com` (also update `CONTACT_EMAIL` in `js/script.js`).
2. **Profile & Project Images**: Replace the SVG placeholders in `assets/images/` with your own portrait or project screenshots (keep filenames or update the `src` attributes and `PROJECTS_DATA` array in `js/script.js`).
3. **Resume**: Replace `assets/resume.pdf` with your actual resume PDF.
4. **Colors & Typography**: Adjust CSS custom properties in `:root` and `html[data-theme='light']` inside `css/style.css`.

## Running Locally

Simply double-click `index.html` or open it in any modern browser (Chrome, Edge, Firefox, Safari).

