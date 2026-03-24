# AI Automated PR Test

This project is a simple React application using Vite for development. It includes a Login and Logout page, protected routes, and state management.

## Installation

1. Clone the repository.
2. Navigate to the project directory.
3. Install dependencies:
   ```bash
   npm install react-router-dom react-hook-form tailwindcss styled-components
   ```
4. Initialize Tailwind CSS:
   ```bash
   npx tailwindcss init -p
   ```

## Project Structure

- `src/components/`: Contains reusable components like `Login.js` and `LogoutButton.js`.
- `src/pages/`: Contains page components like `LoginPage.js` and `DashboardPage.js`.
- `src/store/`: Contains the authentication context.
- `src/App.jsx`: The main application component.

## Running the Project

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to `http://localhost:3000`.