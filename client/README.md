# Doux Event Client

The frontend web application for **Doux Event**, built with React 19 and Vite 8.

## Technologies Used

- **React 19** & **React Router DOM 7** (lazy-loaded routes with `ProtectedRoute` and `GuestRoute` guards)
- **Vite 8** & **Sass (`sass-embedded`)**
- **Axios** & **Socket.IO Client** (REST API communication and real-time event sync)
- **Material UI** & **Bootstrap 5**
- **Notistack** (toast notifications)
- **Day.js** & **React Icons**
- **FingerprintJS** (guest user identification)

## Features

- **Light & Dark Themes**: Persistent theme toggle (`ThemeContext` via `data-theme` attribute).
- **Home Page**: Upcoming events carousel (`DeCarousel`), About section, and Contact form.
- **Events Discovery**: Real-time event list with keyword search, custom date filter, and custom category dropdown.
- **Event Details**: View full event details, attendee list, join/leave events, and delete events (for creators).
- **Create Event**: Protected form with custom `CustomDatePicker`, `CustomTimePicker`, `CustomDropDown`, and image upload.
- **Authentication**: Sign in, sign up, email OTP verification, forgot password, and guest login.

## Custom UI Components

- `src/custom/date_picker/CustomDatePicker.jsx` — Calendar popover date picker with month/year dropdowns and clear/today actions.
- `src/custom/time_picker/CustomTimePicker.jsx` — 12-hour scrollable time picker (`Hr` / `Min` / `AM|PM`) with now/clear/done actions.
- `src/custom/drop_down/CustomDropDown.jsx` — Reusable accessible dropdown supporting select items, custom triggers, icons, and responsive compact mode.

## Configuration

Set the backend server URL in `src/connections/api_connection.js`:

```js
this.baseUrl = 'http://localhost:3250';
```

## Scripts

```bash
npm install        # Install dependencies
npm run dev        # Start Vite dev server (http://localhost:5173)
npm run build      # Build production bundle into dist/
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
```
