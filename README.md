# AI Automated PR Test

This repository is a test project for automating pull requests using AI.

## Project Setup

1. **Initialize Vite Project**:
   ```bash
   npm init vite@latest ai-automated-pr-test --template react-ts
   cd ai-automated-pr-test
   ```

2. **Install Dependencies**:
   ```bash
   npm install react-router-dom react-hook-form tailwindcss styled-components
   npx tailwindcss init -p
   mkdir src/components src/pages src/store
   ```

3. **Configure Tailwind CSS**:
   Edit `tailwind.config.js` and `src/index.css` as per your requirements.

## Project Structure

- `src/components/`: Contains reusable components.
- `src/pages/`: Contains page-level components.
- `src/store/`: Contains state management logic.
- `src/App.jsx`: Main application component.
- `src/LoginPage.jsx`: Login page component.
- `src/DashboardPage.jsx`: Dashboard/home page component.

## Running the Project

1. **Start Development Server**:
   ```bash
   npm run dev
   ```

2. **Build for Production**:
   ```bash
   npm run build
   ```

3. **Run Tests**:
   ```bash
   npm test
   ```