# Dofda3 Akhdar 🐸

**Discover music. Choose your mood. Let the radio play.**

Dofda3 Akhdar is a responsive music discovery and
radio web application built with Next.js, React,
and the Audius API.

The platform provides a simple listening experience
where users can explore different music genres,
discover tracks, save their favourite songs,
and revisit their listening history.

## Project Overview

Dofda3 Akhdar combines a distinctive visual identity
with a modern music player and a lightweight,
client-side architecture.

The project was developed as a functional prototype,
with an emphasis on reusable components,
state management, responsive design, API integration,
and user experience.

## Features

### Music Discovery

- Genre-based radio stations
- Rap, Rock, Hip Hop, and Jazz
- Random genre selection
- Music and artist search
- Static New Releases showcase

### Audio Playback

- Play and pause
- Next and previous tracks
- Shuffle and repeat
- Playback progress and seeking
- Volume and mute controls
- Persistent audio playback across pages
- Global mini player

### Personal Library

- Like and unlike songs
- Recently played tracks
- Listening history grouped by date
- Playback from saved collections
- Persistent browser storage

### User Experience

- Light and dark mode
- Responsive desktop, tablet, and mobile layouts
- Desktop sidebar navigation
- Mobile bottom navigation
- Loading and empty states
- Error handling and artwork fallbacks

## Technology Stack

| Technology     | Purpose                          |
| -------------- | -------------------------------- |
| Next.js        | Full-stack framework and routing |
| React          | Component-based user interface   |
| JavaScript     | Application logic                |
| Tailwind CSS   | Styling and responsive design    |
| Zustand        | Global state management          |
| React Context  | Settings and store providers     |
| Audius API     | Music discovery and streaming    |
| HTML Audio API | Audio playback                   |
| Lucide React   | Interface icons                  |
| localStorage   | Persistent user collections      |
| Vercel         | Deployment platform              |

## Application Architecture

The application separates user interface components,
audio playback, persistent collections, and external
API communication.

```mermaid
flowchart TD
    UI[Application Pages] --> Player[Player Store]
    UI --> Collection[Collection Store]
    UI --> Settings[Settings Context]
    UI --> API[Next.js API Routes]
    Player <--> Engine[Persistent AudioEngine]
    Player --> API
    Engine --> Collection
    Collection <--> Storage[localStorage]
    Settings <--> Storage
    API --> Audius[Audius API]
    Engine --> Stream[Audius Audio Streams]
```

### Architecture Highlights

- A single persistent HTML audio element.
- Shared playback state across application routes.
- Independent stores for playback and music collections.
- Reusable and modular UI components.
- Server-side API routes for music discovery.
- Track normalization to reduce provider dependency.
- Persistent collections using Zustand middleware.

## Project Structure

```text
dofda3-radio/
├── public/
│   └── images/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── tracks/
│   │   │   └── radio/
│   │   ├── search/
│   │   ├── library/
│   │   ├── liked/
│   │   ├── recent/
│   │   ├── settings/
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/
│   │   ├── library/
│   │   ├── player/
│   │   ├── radio/
│   │   ├── releases/
│   │   ├── settings/
│   │   ├── tracks/
│   │   └── ui/
│   ├── context/
│   ├── data/
│   ├── services/
│   ├── stores/
│   └── utils/
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js compatible with the installed Next.js version
- npm
- Git

### Installation

Clone this repository and navigate into the project
directory.

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open <http://localhost:3000> in your browser.

### Environment Variables

The application uses the Audius API.

If using a configurable API base URL, create a
`.env.local` file in the project root:

```env
AUDIUS_BASE_URL=https://api.audius.co/v1
```

The variable is optional when the default API URL
is configured in the Audius service.

Never commit private API credentials to the repository.

## API Endpoints

| Method | Endpoint                 | Description            |
| ------ | ------------------------ | ---------------------- |
| GET    | `/api/tracks?query=rock` | Search music           |
| GET    | `/api/radio?genre=Rock`  | Retrieve a radio queue |

## Production Build

Create an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Design System

The interface uses a custom green and blue-grey
colour palette, inspired by the Dofda3 Akhdar
visual identity.

| Colour           | Hex     |
| ---------------- | ------- |
| Primary Green    | #268F49 |
| Light Green      | #E9F4ED |
| Dark Green       | #1D6B37 |
| Blue Grey        | #3B4654 |
| Dark Background  | #15191D |
| Light Background | #F5F8F4 |

The design includes a custom frog mascot,
reusable interface components, semantic colour
tokens, and responsive layouts.

## Project Status

Functional music discovery prototype.

Current limitations:

- Music availability depends on Audius.
- Rap and Hip Hop share an Audius genre category.
- Radio uses finite, randomized track queues.
- Collections are stored locally in the browser.
- Cross-device synchronization is not implemented.
- New Releases contains illustrative static content.
- Some tracks may be unavailable for playback.
- Authentication and custom playlists are outside
  the current prototype scope.

## Acknowledgements

- Audius — Music API and streaming infrastructure
- Next.js and React — Application framework
- Tailwind CSS — Styling
- Zustand — State management
- Lucide — Interface icons
- Vercel — Hosting infrastructure

Music and artwork belong to their respective
rights holders. Availability through a third-party
API does not establish unrestricted usage rights.

This project is a demonstration prototype and
does not claim ownership of third-party music.

---

## Live Demo

[Visit Dofda3 Akhdar](https://dofda3-akhdar.vercel.app/)

Explore radio stations, discover music,
and build your personal listening collection.

**Dofda3 Akhdar — Find your frequency.**
