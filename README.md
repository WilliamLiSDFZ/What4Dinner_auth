# What4Dinner - Login

Authentication frontend for the What4Dinner app. Handles user login and registration.

## Features

- Email/password login
- Google OAuth login
- Registration with email verification code and activation code
- Dark mode support
- Responsive design

## Tech Stack

- React 19
- React Router DOM 7
- Vite 8

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Routes

| Path | Description |
|------|-------------|
| `/login` | Login page |
| `/register` | Registration page |
| `*` | Redirects to `/login` |
