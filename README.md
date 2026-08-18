# Student Management System

A pastel-themed Student Management System built with Angular standalone components, Reactive Forms, and a simple custom pink design (no Bootstrap, no icons/emojis — plain and clean).

## Features
- Add students via a validated Reactive Form (Name required, Age ≥ 18, Grade 0–100)
- Auto Pass/Fail status (Grade ≥ 50 = Passed) with colored borders/badges
- Performance labels: Excellent / Very Good / Good / Pass / Failed
- Delete students
- Show/Hide details per student card
- Search by name
- Sort by grade (asc/desc)
- Passed/Failed counters
- Show/Hide the whole list
- "No Students Found" empty state

## Run locally
```bash
npm install
npm start
```
App runs on http://localhost:4200

## Build
```bash
npm run build
```

## Deploy to GitHub Pages (from your own machine)

This project already has `angular-cli-ghpages` set up with a `deploy` script, configured for the GitHub username **salmamostafaaa** and a repo named **student-management**.

1. Make sure **Node.js** and **Git** are installed on your machine.

2. Extract this folder, open a terminal inside it, and install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Test it locally first:
   ```bash
   npm start
   ```
   Open http://localhost:4200 to check everything looks right.

4. Create a **new empty repository** on GitHub named `student-management` (from your account salmamostafaaa), then connect and push this project:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Student Management System"
   git branch -M main
   git remote add origin https://github.com/salmamostafaaa/student-management.git
   git push -u origin main
   ```

5. Deploy with one command:
   ```bash
   npm run deploy
   ```
   This builds the app and pushes the output to the `gh-pages` branch automatically.

6. Go to the repo on GitHub → **Settings → Pages**, and make sure the source is set to the `gh-pages` branch (it's created automatically the first time you run `npm run deploy`, but double check it's selected).

7. The site will be live at:
   ```
   https://salmamostafaaa.github.io/student-management/
   ```

**Important:** If the repo ends up with a different name, open `package.json` and change `--base-href=/student-management/` in the `deploy` script to match the actual repo name — otherwise the CSS/JS won't load correctly on GitHub Pages.
