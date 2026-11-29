# Doux Event

Doux Event is a full-stack event management web application with real-time updates, role-based access (registered users and guest users), event filtering, and a responsive light/dark UI.

## Project Structure

```text
doux_event/
├── client/          # React + Vite frontend application
├── server/          # Express + MongoDB + Socket.IO REST API
└── README.md        # Project overview and setup guide
```

For detailed documentation on each part of the stack, see:
- [Client README](./client/README.md)
- [Server README](./server/README.md)

## Features

- **Authentication & Guest Access**:
  - Register with email OTP verification, sign in, and reset passwords.
  - One-click guest login using browser fingerprinting (`@fingerprintjs/fingerprintjs`).
  - JWT (`HS256`) authentication for protected actions.
- **Event Management**:
  - Create events with cover image uploads, date, time, location, category, and description (registered users only).
  - Browse upcoming events in the home carousel or search/filter all events by keyword, date, and category.
  - Join, leave, view details/attendees, and delete events (owner only).
- **Real-Time Updates**:
  - Live event updates across connected clients via Socket.IO.
- **Modern UI**:
  - Light and dark theme support (`data-theme`), custom date/time pickers, and custom dropdown components.

## Tech Stack

- **Frontend**: React 19, Vite 8, React Router 7, Axios, Socket.IO Client, Material UI, Bootstrap 5, Sass
- **Backend**: Node.js, Express 5, MongoDB (Mongoose 9), Socket.IO, JSON Web Tokens (`jsonwebtoken`), Zod, Multer, Nodemailer, bcryptjs

## Quick Start

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB database (local or Atlas)

### 1. Start the Server

```bash
cd server
npm install
```

Create a `.env` file in `server/` (see [Server README](./server/README.md#environment-variables)), then run:

```bash
npm start
```

### 2. Start the Client

```bash
cd client
npm install
npm run dev
```

Update `baseUrl` in `client/src/connections/api_connection.js` if your server runs on a different host/port, then open `http://localhost:5173` in your browser.
