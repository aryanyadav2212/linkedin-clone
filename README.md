# LinkedIn Clone

A frontend-only professional networking application inspired by LinkedIn, built with React, TypeScript, and Tailwind CSS.

The project focuses on creating a responsive and interactive professional networking experience while practising modern frontend engineering.

> **Project Status:** In Development

## Overview

LinkedIn Clone is a frontend project that recreates core professional networking experiences, including browsing a feed, interacting with posts, viewing profiles, and connecting with other users.

The application uses mock data and browser-based persistence for demonstration purposes. It does not currently include a backend or real authentication.

## Features

- [ ] Responsive navigation and application layout
- [ ] Home feed with posts
- [ ] Create and publish posts
- [ ] Like and comment on posts
- [ ] User profile pages
- [ ] Edit profile information
- [ ] Experience, education, and skills sections
- [ ] Suggested connections
- [ ] Connect and disconnect interactions
- [ ] Search users and posts
- [ ] Notifications interface
- [ ] Local data persistence

## Tech Stack

- **React** – Component-based UI development
- **TypeScript** – Static typing
- **Tailwind CSS** – Styling and responsive layouts
- **Vite** – Development server and build tooling
- **React Router** – Client-side routing
- **Lucide React** – Icons

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone <YOUR_REPOSITORY_URL>
cd <YOUR_PROJECT_DIRECTORY>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal.

### Build for Production

```bash
npm run build
```

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── layout/
│   ├── feed/
│   ├── profile/
│   └── shared/
├── pages/
├── data/
├── context/
├── hooks/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

*The structure is subject to change during development.*

## Architecture

The application follows a component-based architecture:

- **Components:** Reusable UI and feature-specific components.
- **Pages:** Individual route-level views.
- **Data:** Mock users, posts, and notifications.
- **Context:** Shared application state.
- **Hooks:** Reusable stateful logic.
- **Utils:** Common helper functions.

## Project Scope

This project is frontend-only.

- No backend or database integration.
- No real authentication or account management.
- Mock data is used to demonstrate application functionality.
- Browser storage is used for persistence where implemented.

## Future Improvements

- Improve accessibility and keyboard navigation.
- Refine responsive layouts.
- Expand networking and profile interactions.
- Improve state management.
- Add frontend testing.

## Author

**Aryan Yadav**

- GitHub: [@aryanyadav2212](https://github.com/aryanyadav2212)

---

Built as a hands-on project to explore modern frontend development and interactive web application design.
