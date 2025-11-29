# Employee Leave Management System

A full-stack web application for managing employee leave requests with role-based access control. Employees can apply for leaves, view their leave balance, and track their requests. Managers can approve or reject leave requests and view team statistics.

## Tech Stack

- **Frontend**: React + Redux Toolkit
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)

## Features

### Employee Features
- ✅ User Registration and Login
- ✅ Apply for leave (Sick, Casual, Vacation)
- ✅ View leave requests with status
- ✅ View leave balance (Sick: 10, Casual: 5, Vacation: 5)
- ✅ Cancel pending requests
- ✅ Dashboard with statistics

### Manager Features
- ✅ Login
- ✅ View all pending leave requests
- ✅ Approve or Reject leaves with comments
- ✅ View all employees' leave history
- ✅ Dashboard with team statistics

## Project Structure

```
employee-leave-management-system/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── LeaveRequest.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── leaves.js
│   │   └── dashboard.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── employee/
│   │   │   └── manager/
│   │   ├── store/
│   │   │   └── slices/
│   │   ├── utils/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd employee-leave-management-system
```

### 2. Install Dependencies

Install root dependencies:
```bash
npm install
```

Install backend dependencies:
```bash
cd backend
npm install
```

Install frontend dependencies:
```bash
cd ../frontend
npm install
```

Or use the convenience script:
```bash
npm run install-all
```

### 3. Environment Variables

#### Backend (.env)

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/leave-management
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

#### Frontend (.env)

Create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# For local MongoDB
mongod

# Or use MongoDB Atlas connection string in MONGODB_URI
```

### 5. Run the Application

#### Option 1: Run Both Servers Together

From the root directory:
```bash
npm run dev
```

#### Option 2: Run Separately

**Backend Server:**
```bash
cd backend
npm run dev
```

**Frontend Server:**
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new employee
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Leaves (Employee)
- `POST /api/leaves` - Apply for leave (protected)
- `GET /api/leaves/my-requests` - Get my leave requests (protected)
- `DELETE /api/leaves/:id` - Cancel a pending request (protected)
- `GET /api/leaves/balance` - Get leave balance (protected)

### Leaves (Manager)
- `GET /api/leaves/all` - Get all leave requests (protected, manager only)
- `GET /api/leaves/pending` - Get pending requests (protected, manager only)
- `PUT /api/leaves/:id/approve` - Approve a leave request (protected, manager only)
- `PUT /api/leaves/:id/reject` - Reject a leave request (protected, manager only)

### Dashboard
- `GET /api/dashboard/employee` - Get employee dashboard stats (protected)
- `GET /api/dashboard/manager` - Get manager dashboard stats (protected, manager only)

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: 'employee' | 'manager'),
  leaveBalance: {
    sickLeave: Number (default: 10),
    casualLeave: Number (default: 5),
    vacation: Number (default: 5)
  }
}
```

### LeaveRequest Model
```javascript
{
  userId: ObjectId (ref: User),
  leaveType: String (enum: 'sick' | 'casual' | 'vacation'),
  startDate: Date,
  endDate: Date,
  totalDays: Number,
  reason: String,
  status: String (enum: 'pending' | 'approved' | 'rejected'),
  managerComment: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Usage

### Creating a Manager Account

Managers need to be created manually in the database or through the registration endpoint with `role: 'manager'`. You can use MongoDB Compass or a script to create a manager account.

Example MongoDB command:
```javascript
db.users.insertOne({
  name: "Manager Name",
  email: "manager@example.com",
  password: "$2a$10$hashedPassword", // Use bcrypt to hash
  role: "manager",
  leaveBalance: { sickLeave: 10, casualLeave: 5, vacation: 5 }
})
```

### Employee Workflow
1. Register/Login as an employee
2. View dashboard to see leave balance and statistics
3. Apply for leave by selecting type, dates, and reason
4. View all requests in "My Requests" page
5. Cancel pending requests if needed

### Manager Workflow
1. Login as a manager
2. View dashboard for team statistics
3. Check "Pending Requests" to see requests awaiting approval
4. Approve or reject requests with optional comments
5. View all requests in "All Requests" page

## Screenshots

_Add screenshots of your application here_

## Environment Variables

See `.env.example` files in both `backend` and `frontend` directories for required environment variables.

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check the `MONGODB_URI` in `.env` file
- For MongoDB Atlas, ensure your IP is whitelisted

### CORS Issues
- Backend CORS is configured to allow requests from `http://localhost:3000`
- Adjust CORS settings in `backend/server.js` if needed

### Port Already in Use
- Change the PORT in backend `.env` file
- Update `REACT_APP_API_URL` in frontend `.env` accordingly

## Future Enhancements

- Email notifications for leave status updates
- Leave calendar view
- Export leave reports
- Multi-level approval workflow
- Leave carry-forward functionality
- Admin panel for user management

## License

This project is open source and available under the MIT License.

## Author

Your Name

## Contributing

Contributions, issues, and feature requests are welcome!

