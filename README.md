# Game World

A full-stack video game catalog web application where users can browse, add, rate, and comment on games in real-time.

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.18-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-8.0-47A248?style=flat&logo=mongodb&logoColor=white)
![GraphQL](https://img.shields.io/badge/GraphQL-16.8-E10098?style=flat&logo=graphql&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-4.7-010101?style=flat&logo=socket.io&logoColor=white)

## Features

- **Browse Games** - View a catalog of games with filtering by platform, genre, and maturity rating
- **Game Details** - Individual game pages with descriptions, metadata, and user interactions
- **User Authentication** - Register and login with JWT-based authentication
- **Add Games** - Authenticated users can add new games with image uploads
- **Real-time Ratings** - Rate games (1-5 stars) with instant updates via WebSocket
- **Real-time Comments** - Comment system with live updates using Socket.io
- **Admin Panel** - GraphQL-powered admin dashboard to manage games and users

## Tech Stack

### Frontend
- **React 18** with functional components and hooks
- **React Router v6** for client-side routing
- **Apollo Client** for GraphQL queries (admin panel)
- **Socket.io Client** for real-time features
- **Vite** for fast development and optimized builds

### Backend
- **Express.js** REST API server
- **MongoDB** with Mongoose ODM
- **Apollo Server v4** for GraphQL API
- **Socket.io** for WebSocket communication
- **JWT** for authentication
- **bcrypt** for password hashing

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client (React)                          │
├─────────────────────────────────────────────────────────────────┤
│  Pages: Home | Game | AddGame | Login | Registration | Admin    │
│  Components: Header | Footer | GameList | GameCard | Filters    │
└─────────────────────────────────────────────────────────────────┘
                    │              │              │
                    │ REST API     │ GraphQL      │ WebSocket
                    ▼              ▼              ▼
┌─────────────────────────────────────────────────────────────────┐
│                       Server (Express)                          │
├─────────────────────────────────────────────────────────────────┤
│  Routes: /registration | /login | /games                        │
│  GraphQL: /graphql (queries & mutations for admin)              │
│  Socket.io: comments & ratings real-time updates                │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        MongoDB                                  │
├─────────────────────────────────────────────────────────────────┤
│  Collections: users | games | comments | ratings                │
└─────────────────────────────────────────────────────────────────┘
```

## Project Structure

```
Game-World/
├── client/                     # React frontend
│   ├── src/
│   │   ├── assets/            # Images, icons, fonts
│   │   ├── components/        # Reusable UI components
│   │   ├── context/           # React Context (user state)
│   │   ├── pages/             # Route-based page components
│   │   ├── config.js          # API URL configuration
│   │   ├── App.jsx            # Main app with routing
│   │   └── main.jsx           # React entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                     # Express backend
│   ├── graphql/               # Apollo Server setup
│   │   ├── typeDefs.js        # GraphQL schema
│   │   ├── resolvers.js       # GraphQL resolvers
│   │   └── index.js           # Server configuration
│   ├── middlewares/           # Express middleware
│   │   └── auth.js            # JWT authentication
│   ├── models/                # Mongoose models
│   │   ├── Game.js
│   │   ├── User.js
│   │   ├── Comment.js
│   │   ├── Rating.js
│   │   └── index.js
│   ├── routes/                # REST API routes
│   │   ├── auth.js            # Login/registration
│   │   ├── games.js           # Game CRUD operations
│   │   └── index.js
│   ├── socket/                # Socket.io handlers
│   │   └── index.js
│   ├── public/                # Static files
│   ├── index.js               # Server entry point
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or cloud instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Falxns/Game-World.git
   cd Game-World
   ```

2. **Set up the server**
   ```bash
   cd server
   cp .env.example .env
   # Edit .env with your configuration
   npm install
   ```

3. **Set up the client**
   ```bash
   cd ../client
   cp .env.example .env
   # Edit .env if needed
   npm install
   ```

### Environment Variables

#### Server (`server/.env`)
```env
PORT=3000
MONGODB_URI=mongodb://localhost/game-world
JWT_SECRET=your-secure-jwt-secret
ADMIN_PASSWORD=your-admin-registration-password
CLIENT_URL=http://localhost:5173
SERVER_URL=http://localhost:3000
```

#### Client (`client/.env`)
```env
VITE_API_URL=http://localhost:3000
VITE_WS_URL=ws://localhost:3000
```

### Running the Application

1. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

2. **Start the server**
   ```bash
   cd server
   npm start
   ```

3. **Start the client** (in a new terminal)
   ```bash
   cd client
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## API Endpoints

### REST API

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/registration` | Register a new user | No |
| POST | `/login` | Login and get JWT | No |
| GET | `/games` | Get all games (with optional filters) | No |
| GET | `/games/:id` | Get game by ID | No |
| POST | `/games` | Add a new game | Yes |
| DELETE | `/games/:id` | Delete a game | Yes |

### GraphQL API (`/graphql`)

```graphql
# Queries
games: [Game!]!
users: [User!]!

# Mutations
deleteGame(gameId: ID!): Game!
deleteUser(userId: ID!): User!
```

### WebSocket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `comments` | Client → Server | Request comments for a game |
| `add-comment` | Client → Server | Add a new comment |
| `delete-comment` | Client → Server | Delete a comment |
| `rating` | Client → Server | Request rating for a game |
| `add-rating` | Client → Server | Add or update a rating |

## License

ISC
