#   

A full-stack web application for managing users built with Node.js, Express, and MySQL.

## Features

- **View Users** - Display all registered users
- **Create User** - Add new users to the system
- **Update User** - Edit user information with password verification
- **Delete User** - Remove users from the database (requires email and password verification)
- **User Count** - Display total number of users on home page
- **Security** - Password and email verification for sensitive operations

## Technologies Used

- **Frontend**: EJS (Embedded JavaScript templating)
- **Backend**: Node.js with Express.js
- **Database**: MySQL
- **Additional Libraries**:
  - `mysql2` - MySQL database connection
  - `uuid` - Generate unique user IDs
  - `@faker-js/faker` - Generate random data
  - `method-override` - Support for HTTP PUT/DELETE methods

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd SQL
```

2. Install dependencies
```bash
npm install
```

3. Set up the database
   - Create a MySQL database named `ONERUPEE_APP`
   - Run the schema:
```sql
CREATE TABLE user(
    id VARCHAR(50) PRIMARY KEY,
    username VARCHAR(50) UNIQUE,
    email VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(50) NOT NULL
);
```

4. Configure database connection in `index.js`
   - Update `host`, `user`, `password`, and `database` in the MySQL connection settings

## Running the Application

Start the server:
```bash
npm start
```

Or with nodemon for development:
```bash
nodemon index.js
```

The application will be available at `http://localhost:8080`

## API Routes

- `GET /` - Home page showing user count
- `GET /user` - View all users
- `GET /user/new` - Form to create a new user
- `POST /user` - Add a new user
- `GET /user/:id/edit` - Edit user form
- `PATCH /user/:id` - Update user information (requires password verification)
- `GET /user/:id/delete` - Delete confirmation form (requires email and password)
- `DELETE /user/:id` - Delete a user (requires email and password verification)

## Author

MANOJ KUMAR V

## License

ISC
