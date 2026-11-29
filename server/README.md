# Doux Event Server

The backend REST API and WebSocket server for **Doux Event**, built with Node.js, Express 5, MongoDB (Mongoose 9), and Socket.IO.

## Technologies Used

- **Node.js** & **Express 5**
- **MongoDB** & **Mongoose 9**
- **Socket.IO** (real-time `update-event` broadcasting)
- **JSON Web Tokens (`jsonwebtoken`)** using `HS256`
- **bcryptjs** (password hashing)
- **Zod 4** (request body validation)
- **Multer 2** (event image uploads to `public/images`)
- **Nodemailer** (OTP & verification emails)
- **Helmet**, **CORS**, **Cookie Parser**, **express-rate-limit**, **dotenv**

## Environment Variables

Create a `.env` file in `server/` with the following variables:

```env
PORT=3250
DATABASE_URI=<your_mongodb_connection_string>
SECRET_KEY=<your_jwt_secret_key>
EMAIL_HOST=<your_smtp_email>
EMAIL_HOST_PASSWORD=<your_smtp_app_password>
```

## API Endpoints

All routes are mounted under `/api`:

### Auth (`/api/auth`)
- `POST /api/auth/register` — Register a new user
- `POST /api/auth/verify-email` — Verify user email with OTP
- `POST /api/auth/send-otp` — Send/resend verification OTP
- `POST /api/auth/login` — Sign in with email and password
- `POST /api/auth/reset-password` — Reset user password
- `POST /api/auth/guest-login` — Sign in as a guest using `browserId`
- `GET /api/auth/profile-details` — Get authenticated user profile *(Protected)*

### Events (`/api/event`)
- `GET /api/event/list` — List all events
- `GET /api/event/:id` — Get a single event by ID
- `POST /api/event/create-event` — Create an event with `event-image` upload *(Protected)*
- `GET /api/event/:id/join` — Join an event *(Protected)*
- `GET /api/event/:id/leave` — Leave an event *(Protected)*
- `GET /api/event/:id/delete` — Delete an event *(Protected)*

## Scripts

```bash
npm install   # Install dependencies
npm start     # Start the server (node index.js)
```
