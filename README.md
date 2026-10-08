# Book Monster (کتاب‌خوار)

A Persian-language, Goodreads-style site for keeping track of what you read. You can add books,
rate and review them, sort them onto shelves, follow other readers and see what they're reading
in a timeline.

I built it at university in 2020: the React frontend and the whole Express + MongoDB API.
It's here mostly as it was. In 2026 I only tidied it up: secrets moved into environment
variables, the two repos merged into one, and it builds on current Node.

| Book list | Book page |
|---|---|
| ![Book list with search](docs/home.png) | ![Book page with rating, shelves and reviews](docs/book.png) |

<sub>Screenshots use sample data and placeholder covers.</sub>

## What it does

- Sign up and log in (bcrypt-hashed passwords, JWT auth)
- Add and edit books with cover images, and look them up by title, author, translator, publisher or ISBN
- Ratings, reviews and personal shelves
- Follow other readers and see their activity in a timeline
- Right-to-left Persian UI with Jalali (Persian calendar) dates

## Stack

| | |
|---|---|
| **client/** | React 16, React Router, Material UI v4 + Bootstrap, Axios, Sass |
| **server/** | Node, Express, MongoDB with Mongoose, JWT, Multer for uploads |

## Running it locally

You'll need Node 18+ and a MongoDB instance (local, or a free Atlas cluster).

```bash
# API
cd server
cp .env.example .env     # then set MONGODB_URI and JWT_KEY
npm install
npm run dev              # http://localhost:3001

# Frontend, in a second terminal
cd client
cp .env.example .env
npm install
npm start                # http://localhost:3002
```

## If I wrote it again today

This is 2020 code and it shows. The pages are big class components that fetch, hold state and
render all at once. Material UI, Bootstrap and reactstrap are mixed together. There's no
TypeScript and there are no tests. Today I'd use function components and hooks, split the data
fetching out (React Query or server components in Next.js), stick to one UI library, and put
request validation on the API.
