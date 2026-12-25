
# InternTrack

A full-stack internship application tracking system built using the MERN stack. InternTrack helps students manage internship applications, track their application status, and organize their internship journey in one place.

## Features

- User Registration and Login
- JWT-based Authentication
- Add Internship Applications
- View All Applications
- Update Application Details
- Delete Applications
- Track Application Status
- Dashboard for Application Management
- Responsive User Interface

## Tech Stack

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt.js

### Development Tools
- VS Code
- Git & GitHub
- Postman
- MongoDB Atlas
- Code0

## Project Structure

```text
InternTrack/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/InternTrack.git
cd InternTrack
```

### 2. Backend Setup

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the server folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 4. Start the Backend

```bash
npm run dev
```

### 5. Frontend Setup

Open another terminal from the project root.

```bash
cd client
npm install
npm run dev
```

### 6. Open the Application

Open the localhost URL displayed in the frontend terminal.

## Application Workflow

1. Register a new account.
2. Login using registered credentials.
3. Access the dashboard.
4. Add internship application details.
5. Update application status.
6. Edit or delete applications.

## Application Status

- Applied
- Shortlisted
- Interview
- Selected
- Rejected

## API Testing

Postman is used to test authentication and application management APIs.

## Security

- Password hashing using bcrypt.
- JWT-based authentication.
- Environment variables for sensitive configuration.
- Protected application routes.

## Future Enhancements

- Email Notifications
- Resume Upload
- Interview Reminders
- Advanced Analytics
- Dark Mode

## Author

**Vipin Kumar**

- B.Tech Computer Science and Engineering
- Third-Year Student
- Full Stack Developer



## Code0 Integration

Code0 was used during the development of InternTrack to assist with project development, debugging, and testing.

### Activity 1: Project Setup
Used Code0 to understand the MERN stack project structure and configure the development environment.



### Activity 2: Backend Development
Used Code0 to assist with Express.js routes, MongoDB integration, and backend functionality.

### Activity 3: Frontend Development
Used Code0 to assist with React components and dashboard development.


### Activity 4: API Testing
Used Code0 to help test and validate API endpoints.


### Activity 5: Bug Fixing
Used Code0 to identify and resolve development errors.




## License

This project is developed for educational and internship assessment purposes.

