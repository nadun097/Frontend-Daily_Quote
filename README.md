# Daily Quote App

A React application with WSO2 Asgardeo authentication for managing and displaying daily quotes.

## Features

- 🔐 WSO2 Asgardeo Authentication (OIDC)
- 🎯 Random Quote Display
- 👨‍💼 Admin Panel for Quote Management
- 🔒 Protected Routes
- 📱 Responsive UI

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- WSO2 Asgardeo account

## Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd Frontend-Daily_Quote
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update with your Asgardeo credentials:
     - `REACT_APP_CLIENT_ID`: Your Asgardeo application client ID
     - `REACT_APP_BASE_URL`: Your app URL (default: http://localhost:3000)
     - `REACT_APP_ASGARDEO_URL`: Your Asgardeo organization URL

4. Start the development server:
```bash
npm start
```

The app will open at http://localhost:3000

## Backend API

Make sure your backend API is running at http://localhost:8080 with the following endpoints:

- `GET /api/quotes/random` - Get random quote
- `GET /api/quotes` - Get all quotes
- `POST /api/quotes` - Create new quote (requires authentication)
- `DELETE /api/quotes/{id}` - Delete quote (requires authentication)

## Usage

1. **Home Page**: View random quotes and get new ones
2. **Login**: Click "Login / Register" to authenticate via Asgardeo
3. **Admin Panel**: Access `/admin` after login to manage quotes

## Project Structure

```
src/
  ├── auth/
  │   └── authConfig.js       # Asgardeo configuration
  ├── components/
  │   ├── Navbar.jsx          # Navigation bar
  │   ├── ProtectedRoute.jsx  # Route guard
  │   └── QuoteCard.jsx       # Quote display component
  ├── pages/
  │   ├── Home.jsx            # Home page
  │   └── Admin.jsx           # Admin panel
  ├── services/
  │   └── quoteService.js     # API service
  ├── App.jsx                 # Main app component
  ├── App.css                 # App styles
  └── index.js                # Entry point
```

## Technologies

- React 18
- React Router 6
- Axios
- @asgardeo/auth-react
- CSS3

## License

MIT
