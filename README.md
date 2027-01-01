# PostFlow

This is social network created with Node.js, Express and PostgreSQL where users can share posts, interact though likes and comments, explore profiles and discover trendings.

## Preview

### Home

#### Desktop

![Desktop](README-assets/Desktop/Home_Desktop.png)

#### Mobile
![Desktop](README-assets/Mobile/Home_Mobile.png)

##### Drop-down bar in mobile

![Desktop](README-assets/Mobile/drop-down%20bar%20Mobile.png)

Users can browse or create posts, like them, comment, search for content, view trending posts, and discover recommended users.

### Profile

#### Desktop

![Desktop](README-assets/Desktop/Profile_Desktop.png)

#### Mobile
![Desktop](README-assets/Mobile/Profile_Mobile.png)

Each profile displays the user's information and all their published posts.

### Login

#### Desktop

![Desktop](README-assets/Desktop/LogIn_Desktop.png)

#### Mobile
![Desktop](README-assets/Mobile/LogIn_Mobile.png)

Users can securely authenticate using JWT with Refresh Token Rotation.

### Register

#### Desktop

![Desktop](README-assets/Desktop/Register_Desktop.png)

#### Mobile
![Desktop](README-assets/Mobile/Register_Mobile.png)

Users can register securely. Input is validated with Zod, and authentication is handled using JWT and Refresh Token Rotation.

## Features

- User registration and login.
- JWT authentication.
- Refresh Token Rotation.
- Create and delete your own posts.
- Likes system.
- Share posts.
- Comments and replies.
- Trending posts.
- User recommendations.
- Post search.
- User profiles.

## Technologies

### Backend

- Node.js
- Express
- PostgreSQL
- JWT
- bcrypt
- Zod
- Cron Jobs
- Node Postgres
- Rate limit
- Helmet
- Cookie Parser

### Frontend

- HTML
- CSS
- JavaScript

### Tools

- Git
- GitHub
- pgAdmin

## Architecture

The project follows a layered architecture, where each layer has a single responsibility:

- Router
- Controller
- Service
- Middleware
- Database

In addition, the project includes the following supporting modules:

- Schemas
- Config
- Cron Jobs

**Schemas** contain the input validation logic implemented with Zod.

**Config** contains the database connection (PostgreSQL pool) and JWT configuration.

**Cron Jobs** contains scheduled tasks, such as cleaning up expired refresh tokens.

## Database Structure

PostFlow uses PostgreSQL as its relational database. The main entities are:

- **Users:** Stores user account information and profile data.
- **Posts:** Stores publications created by users.
- **Likes:** Handles interactions between users and posts.
- **Comments:** Stores comments and replies on posts.
- **Comment Likes:** Manages likes on comments.
- **Refresh Tokens:** Stores refresh tokens for session management.

The database uses relationships between these entities to maintain data consistency and enforce ownership rules.

## Installation

### Requirements

Before installing PostFlow, make sure you have the following software installed:

- Node.js (v24 or later)
- PostgreSQL (v18 or later)
- Git
- pgAdmin 4 (recommended)

### Clone the repository

Clone the repository using the following command:

```bash
git clone https://github.com/YoSoyVenom/PostFlow.git
cd PostFlow
```

Open the project in your preferred code editor.

### Install dependencies

Install all project dependencies by running:

```bash
npm install
```

### Environment variables

Create a `.env` file in the project's root directory and add the following environment variables:

- **ACCESS_SECRET_KEY** – Secret key used to sign access tokens.
- **REFRESH_SECRET_KEY** – Secret key used to sign refresh tokens.
- **DB_PASSWORD** – Your PostgreSQL database password.

An example `.env` file is included below. 

Copy .env.example to a new file named .env and replace the example values with your own configuration.

### Database

Create a PostgreSQL database and execute the `schema.sql` script using pgAdmin 4 (or any PostgreSQL client). This will create all the tables required to run PostFlow.

### Run the application

Start the development server with:

```bash
npm run dev
```

or, if you use the production script:

```bash
npm start
```

## Authentication Flow

PostFlow uses JWT to manage user sessions with an `access_token` and a `refresh_token`.

- **access_token** - This token is used to access protected resources and retrieve user information. It has a lifespan of 15 minutes.
- **refresh_token** - This token is used to generate a new access token when it expires. It is stored in the database to implement Refresh Token Rotation and has a lifespan of 7 days.

Both tokens are stored as HTTP-only cookies using `cookie-parser`.

When a refresh token is used, PostFlow generates a new access token and refresh token. The old refresh token is removed from the database and replaced with the new one.

To prevent the use of invalid refresh tokens, the token received from the user is compared with the stored token in the database.

Expired refresh tokens are automatically removed through scheduled Cron Jobs.

Refresh Token Rotation improves security by invalidating previously used refresh tokens and reducing the risk of token reuse.

## Future Improvements

- Password recovery.
- Image uploads.
- User search.
- Navigate to user profiles from posts.
- Post editing.

## Author

Sebastián Guevara

Full Stack Developer passionate about building web applications and learning new technologies.

LinkedIn: https://www.linkedin.com/in/sebastian-guevara-828069260

GitHub: https://github.com/YoSoyVenom