# 🖥️ Ranjeet Kumar - Portfolio Frontend

This directory contains the user interface (UI) and user experience (UX) layer of the Ranjeet Kumar developer portfolio. It is engineered as a lightning-fast React application built on Vite and styled using custom Tailwind utility classes, modern glassmorphic panels, and Framer Motion micro-animations.

---

## 🛠️ Key Dependencies

*   **Vite**: Next-generation frontend bundler for instant Hot Module Replacement (HMR).
*   **Tailwind CSS**: Utility-first CSS framework customized with thematic forest-dark variables.
*   **Framer Motion**: State-driven visual animation engine powering custom viewport trigger slides, card hover interactions, and entrance effects.
*   **Lucide React**: Clean, minimalist vector iconography designed for software interfaces.
*   **React Router Dom**: Dynamic browser routing systems.

---

## 🚀 Available Scripts

In the project directory, you can run:

### `npm install`
Installs all package dependencies specified in the `package.json` file.

### `npm run dev`
Launches the local development server with Hot Module Replacement.
*   Default address: `http://localhost:5173`

### `npm run build`
Compiles, optimizes, and bundles the application for production.
*   Outputs a highly compressed production-ready bundle to the `dist/` directory.
*   Features static assets and fully minified CSS/JS resources.

### `npm run preview`
Locally boots the production build generated in the `dist/` folder to check performance and responsiveness before actual deployment.

### `npm run lint`
Runs ESLint audits across JavaScript and JSX files to maintain strict clean code and formatting practices.

---

## 📦 Folder Structure

*   `src/assets/`: Holds the brand logo images (`rk_logo.png`) and system graphics.
*   `src/components/`: Modular React components:
    *   `Navbar.jsx`: Fixed header with backdrop-blur and mobile toggle menus.
    *   `Hero.jsx`: Main introduction with interactive 3D elements and a mock terminal.
    *   `About.jsx`: Background, education history, and profile metrics.
    *   `Skills.jsx`: Visual charts showing tech stack core proficiencies.
    *   `Projects.jsx`: Layout showcasing previous professional projects.
    *   `Contact.jsx`: Glassmorphic dynamic email submission panel.
    *   `Footer.jsx`: High-tech divider, copyright, and link assets.
*   `src/index.css`: Core design system configurations including scrollbar templates, glassmorphism utilities, and keyframe animations.
