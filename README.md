# CV Anna - React Project

This project has been migrated from HTML/CSS to React + Vite.

## Prerequisites
You need **Node.js** installed to run this project.
Download it here: [nodejs.org](https://nodejs.org/)

## Getting Started

1.  **Install Dependencies**:
    Open a terminal in this folder and run:
    ```bash
    npm install
    ```

2.  **Run Locally**:
    ```bash
    npm run dev
    ```
    Open the link shown in the terminal (usually `http://localhost:5173`).

3.  **Build for Production**:
    ```bash
    npm run build
    ```

## Project Structure
- `src/components`: UI Components (Navbar, Hero, etc.)
- `src/styles`: CSS files (including Dark Mode variables)
- `src/assets`: Images
- `public`: Static files (cv.pdf)

## Customization
- **CV File**: Replace `public/cv.pdf` with your actual resume.
- **Dark Mode**: Colors are defined in `src/styles/index.css` under `:root` and `[data-theme='dark']`.
- **Legacy Files**: Your old site is backed up in the `legacy_src` folder.

## Deployment (Vercel)
1.  Push this folder to a GitHub repository.
2.  Import the repo in Vercel.
3.  Deploy! (Settings are automatic for Vite).
