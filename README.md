# OmuK Travellers

> A modern tourism and travel platform built with React, Vite, Tailwind CSS, Framer Motion, and multilingual support.

OmuK Travellers is a modern travel and tourism platform designed to showcase destinations, journeys, packages, travel experiences, and the OmuK Travellers community through an immersive and responsive web experience.

---

##  Features

-  Travel and adventure destinations
-  Featured journeys and travel stories
-  Travel packages
-  Interactive destination gallery
-  About OmuK Travellers community
-  Travel vision and philosophy
-  Social media integration
-  English and Bengali language support
-  Smooth animations and page transitions
-  Fully responsive design
-  Modern nature-inspired visual design
-  Reusable React components
-  Fast Vite development environment

---

#  Website Sections

The homepage is organized into independent sections:

```text
Home
│
├── Hero
├── Gallery
├── Featured Journeys
├── About
├── Vision
├── Packages
├── Tour Booking
└── Social Media
```

---

##  Hero Section

The Hero section introduces the OmuK Travellers brand with a cinematic travel background, modern typography, animations, and call-to-action elements.

---

##  Gallery

The Gallery showcases travel destinations, adventures, landscapes, and memorable experiences using an interactive image-based layout.

---

##  Featured Journeys

The Featured Journeys section highlights selected travel experiences.

Each journey can include:

- Destination
- Travel year
- Journey title
- Description
- Extended story content
- Interactive animations
- Responsive layout

---

##  Travel Packages

The Packages section displays available travel packages in a responsive card-based layout.

Each package includes:

- Package image
- Package title
- Destination
- Duration
- Description

---

##  About OmuK Travellers

The About section introduces the OmuK Travellers community, its background, mission, and approach to travel.

The section focuses on creating meaningful travel experiences while encouraging exploration, adventure, and community.

---

##  Vision

The Vision section presents the long-term ideas and goals behind OmuK Travellers.

---

##  Social Media

The website provides access to OmuK Travellers' social media platforms, including:

- Facebook
- Instagram
- YouTube
- LinkedIn

---

#  Multilingual Support

OmuK Travellers supports multiple languages using:

- **i18next**
- **react-i18next**

### Available Languages

-  English
-  Bengali

Translation files are organized separately for each language.

```text
src/localization/
│
├── en/
│   ├── about.json
│   ├── brand.json
│   ├── cta.json
│   ├── footer.json
│   ├── gallery.json
│   ├── hero.json
│   ├── journeys.json
│   ├── navbar.json
│   ├── packages.json
│   ├── social.json
│   └── vision.json
│
└── bn/
    ├── about.json
    ├── brand.json
    ├── cta.json
    ├── footer.json
    ├── gallery.json
    ├── hero.json
    ├── journeys.json
    ├── navbar.json
    ├── packages.json
    ├── social.json
    └── vision.json
```

The main i18next configuration is located at:

```text
src/localization/i18n.js
```


# 📸 Website Screenshots

## 🌄 Hero Section

![Hero Section](./screenshots/hero.png)

---

## 🏞️ Gallery Section

![Gallery Section](./screenshots/gallery.png)

---

## 🧭 Featured Journeys Section

![Featured Journeys Section](./screenshots/featured.png)

---

## 🌎 Vision Section

![Vision Section](./screenshots/vision.png)

---

## 🎒 Travel Packages Section

![Travel Packages Section](./screenshots/package.png)

---

## 🖥️ Full Website Preview

![OmuK Travellers Preview](./screenshots/full-preview.png)

---

#  Animations

The project uses **Framer Motion** to create a smooth and interactive experience.

Animations include:

- Page transitions
- Section entrance animations
- Scroll-based animations
- Hover effects
- Image scaling
- Button interactions
- Mobile navigation animations
- Animated cards
- Smooth UI transitions

---

#  Responsive Design

The website is designed to work across different screen sizes:

-  Desktop
-  Laptop
-  Tablet
-  Mobile

The layout, typography, images, navigation, cards, and animations adapt to different screen sizes.

---

#  Technologies Used

## Frontend

- React
- Vite
- JavaScript
- JSX
- Tailwind CSS

## UI & Animation

- Framer Motion
- Lucide React
- React Icons

## Internationalization

- i18next
- react-i18next

## Development Tools

- Node.js
- npm
- ESLint
- Git
- GitHub
- Vercel

---

#  Project Structure

```text
OmuK-Travellers
|
|-- README.md
|
`-- frontend
    |
    |-- public
    |   `-- Assets (images, logos, packages)
    |
    |-- src
    |   |
    |   |-- components
    |   |   `-- Reusable UI components
    |   |
    |   |-- pages
    |   |   `-- Website pages and sections
    |   |
    |   |-- data
    |   |   `-- Static travel data
    |   |
    |   |-- localization
    |   |   `-- English & Bengali translations
    |   |
    |   |-- layouts
    |   |   `-- Page layouts
    |   |
    |   |-- router
    |   |   `-- Application routing
    |   |
    |   |-- styles
    |   |   `-- Global styles
    |   |
    |   |-- App.jsx
    |   `-- main.jsx
    |
    |-- package.json
    `-- vite.config.js
```

---

#  Getting Started

## Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git

Check the installed versions:

```bash
node --version
npm --version
git --version
```

---

#  Installation

## 1. Clone the Repository

```bash
git clone git@github.com:code-withrafi/OmuK-Travellers.git
```

## 2. Navigate to the Project

```bash
cd OmuK-Travellers
```

## 3. Navigate to the Frontend

```bash
cd frontend
```

## 4. Install Dependencies

```bash
npm install
```

---

#  Run the Development Server

Start the Vite development server:

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

Open the URL in your browser.

---

#  Production Build

Create a production build:

```bash
npm run build
```

The production files will be generated inside:

```text
frontend/dist/
```

Preview the production build locally:

```bash
npm run preview
```

---

#  Managing Images

Website images are stored inside:

```text
frontend/public/images/
```

Package images are stored inside:

```text
frontend/public/packages/
```

For example:

```text
frontend/public/images/hero.jpg
```

is referenced in the application as:

```text
/images/hero.jpg
```

A package image such as:

```text
frontend/public/packages/Beijing.JPG
```

is referenced as:

```text
/packages/Beijing.JPG
```

---

#  Adding a New Travel Package

Package data is managed through:

```text
src/data/packages.js
```

English translations are located at:

```text
src/localization/en/packages.json
```

Bengali translations are located at:

```text
src/localization/bn/packages.json
```

This separates package information, translations, and UI components.

---

#  Reusable Components

Reusable components are organized into different categories.

## Common Components

Located at:

```text
src/components/common/
```

Includes:

- `Navbar.jsx`
- `Footer.jsx`
- `LanguageSwitcher.jsx`
- `PageTransition.jsx`
- `ScrollProgress.jsx`
- `ImageLoader.jsx`

## UI Components

Located at:

```text
src/components/ui/
```

Includes:

- `Button.jsx`
- `SectionTitle.jsx`
- `AnimatedCard.jsx`

## Animation Components

Located at:

```text
src/components/animations/
```

Includes:

- `MotionWrapper.jsx`
- `variants.js`

---

#  Design System

OmuK Travellers uses a dark, natural, and adventure-inspired visual identity.

### Primary Colors

```text
#273338
#2B5748
#618764
#9CB080
#FFFAF3
#F5F5F5
```

### Design Principles

-  Nature-inspired colors
-  Cinematic travel photography
-  Clean typography
-  Glassmorphism
-  Rounded cards
-  Smooth transitions
-  Responsive layouts
-  Image-focused storytelling

---

#  Git Workflow

Check the current repository status:

```bash
git status
```

Add changes:

```bash
git add .
```

Create a commit:

```bash
git commit -m "Update OmuK Travellers website"
```

Push changes:

```bash
git push
```

The main branch is:

```text
main
```

---

#  Deployment

OmuK Travellers is designed to be deployed using **Vercel**.

Since the React/Vite application is located inside the `frontend` directory, configure Vercel to use:

```text
Root Directory: frontend
```

### Recommended Vercel Configuration

```text
Framework Preset: Vite
Root Directory: frontend
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

After deployment, Vercel will provide a production URL for the website.

---

#  Project Goals

The main goals of OmuK Travellers are to:

- Promote travel and tourism
- Showcase destinations and travel experiences
- Encourage adventure and exploration
- Promote responsible travel
- Build an engaging travel community
- Provide a multilingual travel platform
- Deliver a modern responsive user experience
- Create an immersive digital travel experience

---

#  Future Improvements

Potential future features include:

-  Online package booking
-  Dedicated package detail pages
-  Tour registration
-  User authentication
-  Travel itinerary management
-  Online payment integration
-  Destination search and filtering
-  Interactive maps
-  Customer reviews
-  Travel blog
-  Admin dashboard
-  Database integration
-  Additional language support
-  Travel analytics

---

# Developed By

## Iftekhar Ibne Masud Rafi

GitHub:

```text
https://github.com/code-withrafi
```
Linkedin:

```text
www.linkedin.com/in/iftekhar-ibne-masud-rafi-a27206357
```

Project:

```text
OmuK Travellers
```

Live Link:

```text
https://omuktravellers.vercel.app/
```

---

#  License

OmuK Travellers is proprietary software developed for the OmuK Travellers tourism and travel platform.

Unless explicitly authorized by the copyright holder, no part of this project may be:

1. Copied, reproduced, or redistributed
2. Modified or adapted for redistribution
3. Published or publicly repackaged
4. Sold, sublicensed, or commercially exploited
5. Used as the basis for another product or service

The source code is provided for authorized development, evaluation, and demonstration purposes only. Permission to use, modify, or distribute this software beyond those purposes must be obtained from the copyright holder.

Third-party libraries, frameworks, fonts, images, and other external assets used by this project remain subject to their respective licenses and terms of use.

For licensing inquiries or permission requests, please contact the project owner.

```text
© OmuK Travellers. All rights reserved.
```

---

#  OmuK Travellers

> Explore. Experience. Connect.

Built with love using React, Vite, Tailwind CSS, Framer Motion, and i18next.
