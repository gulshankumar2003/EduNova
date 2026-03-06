# EduNova - Learn from Experts

EduNova is a full-stack web application designed to connect students with verified experts for personalized learning.

## Features
- **Authentication:** Register and login as a student or tutor using Passport.js.
- **Expert Directory:** Browse through a list of verified tutors with their specialties and ratings.
- **Real-time Chat:** Direct messaging between students and tutors using Socket.io.
- **Production Ready:** Secure session storage with MongoStore and security headers with Helmet.
- **Responsive UI:** Modern design using Bootstrap and custom CSS.

## Setup and Installation

### 1. Configure Environment Variables
Create a `.env` file in the root directory (already created for you) with the following content:
```env
DB_URL=your_mongodb_atlas_url_or_local_url
SESSION_SECRET=a_strong_random_secret
NODE_ENV=development
PORT=3000
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Seed the Database
To populate initial tutor and user data:
```bash
node seeds.js
```

### 4. Start the Application
For development:
```bash
npm start
```
The server will be available at `http://localhost:3000`.

## Deployment
This app is configured for production:
- **Session Store:** Uses `connect-mongo` to store sessions in MongoDB (prevents memory leaks and data loss).
- **Security:** Uses `helmet` to set various HTTP security headers.
- **Proxy Trust:** Configured to work behind proxies (like Heroku or Nginx).

## Project Structure
- `index.js`: Main entry point and server configuration.
- `models/`: Mongoose schemas for User, Tutor, Chat, and Student.
- `routes/`: Express routes for authentication, tutors, and chat.
- `views/`: EJS templates for all pages and components.
- `public/`: Static assets like CSS, JS, and images.
- `seeds.js`: Script to populate initial tutor and user data.
