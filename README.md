# ⚡ Personal Portfolio Website — Neobrutalism Edition

<div align="center">

  ![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)
  ![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=black)
  ![GSAP](https://img.shields.io/badge/GSAP-Animations-88CE02?style=for-the-badge&logo=greensock&logoColor=black)
  ![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-FF5757?style=for-the-badge&logoColor=white)

  <p align="center">
    <b>A high-performance personal portfolio built with React, Tailwind CSS, GSAP, and Lenis Smooth Scroll. Designed with bold Neobrutalism aesthetics to showcase Backend Architecture, API Services, and Software Testing expertise.</b>
  </p>

  <p align="center">
    <a href="#-key-features">Key Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-project-structure">Project Structure</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-environment-variables">Environment Variables</a>
  </p>

</div>

---

## 🎨 Design Theme: Neobrutalism

This portfolio breaks away from generic minimalist designs by embracing **Neobrutalism**:
* **High Contrast Colors**: Vivid accents (`#FFDE59`, `#5CE1E6`, `#FF5757`) paired with deep `#000000` borders and slate containers.
* **Hard Shadows & Thick Borders**: Tactile `4px` and `8px` solid offset shadows for interactive feedback.
* **Micro-interactions**: Hover transforms, active press states, and entrance animations for a responsive, physical feel.

---

## 🚀 Key Features

* ⚡ **Ultra-Smooth Scrolling**: Integrated with **Lenis.js** and synchronized with **GSAP ScrollTrigger** for a seamless experience.
* 🎭 **Entrance & Exit Animations**: GSAP timelines driven by `IntersectionObserver` for staggered component entrance effects.
* 🔒 **Scroll Lock Loading Screen**: Custom animated initial loader that locks browser scrolling until fully mounted.
* 📁 **Dynamic Case Study Details**: Independent React Router page (`/project/:id`) tailored for engineering deep dives (*Overview $\rightarrow$ Problem $\rightarrow$ Solution $\rightarrow$ Key Features*).
* ✉️ **Client-Side Contact Handling**: Integrated directly with **EmailJS** for instant inbox delivery without backend middleware overhead.
* 📱 **Fully Responsive Layout**: Adaptive Neobrutalism UI layout for Mobile, Tablet, and Desktop resolutions.

---

## 🛠️ Tech Stack

### Core Framework & Build Tool
* **React 18** — UI Library
* **Vite** — Next-Generation Frontend Tooling
* **React Router DOM v6** — Single Page Application Routing

### Styling & UI
* **Tailwind CSS** — Utility-first CSS Framework
* **Iconify / Skill Icons** — Tech stack badge vector icons

### Animation & Smooth Scroll
* **GSAP (GreenSock)** & `@gsap/react` — Timeline-based entrance animations
* **Lenis (`lenis/react`)** — Smooth momentum scrolling

### Form Handling
* **EmailJS (`@emailjs/browser`)** — Serverless email routing

---
