# Bharathi Vijjurothu — Personal Developer Portfolio

A light minimal, modern editorial personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Tech Stack

- React.js (Vite)
- Tailwind CSS
- Framer Motion
- Lucide React

## Project Structure

```text
src/
  assets/
    TechIcons.jsx         # Minimal icons for technical skills
  components/
    Navbar.jsx            # Sticky navigation bar with active indicator & mobile menu
    Hero.jsx              # Hero introduction, CTAs, profile frame & availability badge
    About.jsx             # About prose & highlight cards
    Skills.jsx            # Categorized technical skills grid
    Projects.jsx          # 4 featured projects with modal preview for placeholder links
    Experience.jsx        # Vertical timeline for internship experience
    Education.jsx         # Academic degree & specialization card
    Contact.jsx           # Direct contact links & validated form with mailto draft
    Footer.jsx            # Wordmark, links, social icons & dynamic copyright
    SectionHeader.jsx     # Shared editorial section header
  data/
    portfolioData.js      # Centralized content, links, and placeholders
  App.jsx
  App.css
  main.jsx

public/
  images/                 # Profile photo & project thumbnails
  resume/                 # Resume PDF
```

## Customization Guide

1. **Profile Image**: Place your photo in `public/images/` (e.g. `public/images/profile.jpg`) and update `siteConfig.profileImage` in `src/data/portfolioData.js`.
2. **Resume PDF**: Replace `public/resume/Bharathi_Vijjurothu_Resume.pdf` with your actual resume PDF, or update `siteConfig.resumeUrl` in `src/data/portfolioData.js`.
3. **Email, GitHub & LinkedIn**: Update `siteConfig.contact` in `src/data/portfolioData.js` and set the `*IsPlaceholder` flags to `false`.
4. **Project URLs & Education**: Update `projectsData.items` (`liveUrl`, `githubUrl`) and `educationData` (`institution`, `graduationYear`) in `src/data/portfolioData.js`.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
