# 🌌 Ranjeet Kumar | Full-Stack Developer Portfolio

A premium, high-fidelity developer portfolio website engineered with futuristic cybernetic aesthetics, interactive 3D elements, and a high-performance full-stack architecture powered by React and Java Spring Boot.

---

## 🎨 Design Theme & Core Aesthetics

This portfolio represents a state-of-the-art visual overhaul designed to captivate visitors immediately:
*   **Deep Forest Black & Mint Theme**: Custom HSL dark-mode palette tailors vibrant mint greens (`#34d399`), deep emeralds (`#10b981`), and neon cyber-lime colors against a deep forest dark backing.
*   **Glassmorphism & Glow Systems**: Multi-layered card backings with backing blur filters (`backdrop-blur-xl`), neon drop-shadows, and smooth micro-animations for high tactile engagement.
*   **Interactive 3D Parallax**: Dynamic floating hardware shapes (CPUs, databases) that follow mouse movements in perspective space.
*   **Engineering HUD Dashboard**: Sleek developer terminal mockup, tech grid pattern overlays, and a custom circular radar-HUD brand identity in the navbar.

---

## 🚀 Key Features

*   💻 **Interactive Developer Terminal**: Interactive mock CLI shell demonstrating specialized core stacks, thread safety loading, and system architecture.
*   📊 **Specialized Core Stacks**: Beautifully displays proficiency in **Java Core & OOP concepts**, Web Development, and Spring frameworks.
*   📫 **Futuristic Contact Form**: Interactive glassmorphic input panels featuring glowing states, high-contrast inputs, and smooth validation feedback.
*   📂 **Premium Project Showcases**: Modern grid showcasing engineering and open-source contributions, featuring hover scales and live action indicators.
*   📱 **Fully Responsive Layout**: High-tech desktop HUD layouts that scale and collapse cleanly down to mobile viewport heights.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React (v18), Vite, Tailwind CSS, Framer Motion, Lucide Icons |
| **Backend** | Java Core, Spring Boot, Spring Web, MongoDB |
| **Styling** | Vanilla Tailwind, CSS Glassmorphism, Neon Glow Utilities, Space Grotesk & Plus Jakarta Sans typography |
| **Development** | Maven, NPM, Git, ESLint |

---

## 📂 Repository Structure

The project is structured as a clean full-stack monorepo:

```
├── frontend/             # React application (Vite bundler, Tailwind CSS)
│   ├── src/
│   │   ├── assets/       # Branding and media assets
│   │   ├── components/   # Visual component library (Hero, About, Projects, etc.)
│   │   └── App.jsx       # Main layout and client router
│   ├── package.json      # Frontend package configuration
│   └── vite.config.js    # Bundler config
│
└── backend/              # Spring Boot backend
    └── backend/
        ├── src/          # Source java files, repositories, models
        └── pom.xml       # Maven dependencies config
```

---

## ⚙️ Quick Start Guide

Follow these steps to run the portfolio on your local machine:

### 1. Prerequisites
Ensure you have the following installed:
*   **Node.js** (v18.x or higher)
*   **Java JDK** (v17 or higher)
*   **Maven**
*   **MongoDB** (Local instance or Atlas cloud cluster URI)

### 2. Frontend Execution
```bash
# Navigate to the frontend directory
cd frontend

# Install package dependencies
npm install

# Run the local development server (Vite)
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 3. Backend Execution
Configure your MongoDB URI in `backend/backend/src/main/resources/application.properties` and then run:
```bash
# Navigate to the backend directory
cd backend/backend

# Build the Maven project
mvn clean install

# Launch the Spring Boot server
mvn spring-boot:run
```

---

## 🌐 Contact and Profiles

*   **LinkedIn**: [Ranjeet Kumar](https://www.linkedin.com/in/ranjeet-kumar-36659b241/)
*   **GitHub**: [@RanjeetKumar228](https://github.com/RanjeetKumar228)
*   **Status**: Ready to contribute to impact-driven production projects.
