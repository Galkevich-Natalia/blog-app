# Blog App

A blog web application built with React and Vite.  
The project demonstrates working with routing, global state management using Redux Toolkit, RTK Query, and a modern UI stack.

## Features

- Display a list of blog posts
- View a single post
- Client-side navigation using React Router
- Data fetching and caching with Redux Toolkit and RTK Query
- Global state management with Redux Toolkit
- User notifications with React Toastify
- Styling using Material UI, Emotion, and Styled Components

## Tech Stack & Dependencies

### Core Technologies

- React
- Vite
- React Router DOM
- Redux Toolkit (including RTK Query)

### State Management

- Redux Toolkit — global state management
- RTK Query — server state management, data fetching, and caching

### UI & Styling

- Material UI
- Emotion (`@emotion/react`, `@emotion/styled`)
- Styled Components

### Additional Libraries

- React Toastify — user notifications

All dependencies are listed in the `package.json` file.

## Environment Variables

The project uses environment variable stored in a `.env` file.

The `.env` file is added to `.gitignore` and is **not included in the repository**.

### Creating a `.env` file

1. Create a `.env` file in the root of the project
2. Add the following variable:

````env
VITE_API_URL=https://jsonplaceholder.typicode.com


## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation & Run

1. Clone the repository:

   ```bash
   git clone https://github.com/Galkevich-Natalia/blog-app

````

2. Navigate to the project directory:

   ```bash
   cd blog-app

   ```

3. Install dependencies:

   ```bash
   npm install

   ```

4. Run the project in development mode:
   ```bash
   npm run dev
   ```

After starting, the application will be available at:
http://localhost:5173
