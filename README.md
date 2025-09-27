# Quantumbay Admin Panel

A comprehensive admin panel for Quantumbay, a web hosting and cloud services provider. Built with Node.js, Express, MongoDB, and EJS, featuring role-based access control, secure JWT authentication, and a premium UI with light/dark themes.

## Features

- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **Role-Based Access Control**: Three admin roles (super_admin, service_manager, financial_admin)
- **Premium UI**: Modern design with light/dark theme toggle and responsive layout
- **CRUD Operations**: Full management for services, customers, orders, and admin users
- **Reports & Analytics**: Financial reports and system statistics
- **Professional Structure**: Error handling, logging, and scalable architecture

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: EJS templating, Custom CSS
- **Authentication**: JWT, bcrypt
- **Session Management**: express-session

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/quantumbay-admin.git
cd quantumbay-admin
```

2. Install dependencies:
```bash
pnpm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`

5. Start MongoDB service

6. Run the application:
```bash
# Development
pnpm run dev

# Production
pnpm start
```

7. Setup first admin user:
```bash
pnpm run setup
```
Default credentials: admin@quantumbay.com / admin123

## Usage

- Access the admin panel at `http://localhost:3000`
- Login with admin credentials
- Navigate through different sections based on your role permissions

## API Endpoints

### Authentication
- `POST /login` - Admin login
- `GET /logout` - Admin logout

### Dashboard
- `GET /dashboard` - Main dashboard with statistics

### Services (Service Manager & Super Admin)
- `GET /services` - List all services
- `POST /services/add` - Add new service
- `PUT /services/update/:id` - Update service
- `DELETE /services/delete/:id` - Delete service

### Customers (Service Manager & Super Admin)
- `GET /customers` - List all customers
- `POST /customers/add` - Add new customer
- `PUT /customers/update/:id` - Update customer
- `DELETE /customers/delete/:id` - Delete customer

### Orders (Service Manager & Super Admin)
- `GET /orders` - List all orders
- `POST /orders/add` - Add new order
- `PUT /orders/update/:id` - Update order status

### Reports (Financial Admin & Super Admin)
- `GET /reports` - Financial reports and analytics

### Admin Management (Super Admin Only)
- `GET /admins` - List all admin users
- `POST /admins/add` - Add new admin
- `PUT /admins/update/:id` - Update admin
- `DELETE /admins/delete/:id` - Delete admin

### Settings (Super Admin Only)
- `GET /settings` - System settings

## Database Models

- **Admin**: System administrators with role-based permissions
- **Customer**: Client information and billing details
- **Service**: Hosting/cloud service offerings
- **Order**: Customer service subscriptions
- **Log**: System activity logging
- **Notification**: Admin alerts and messages

## Security Features

- JWT token authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation and sanitization
- Error handling middleware
- Session management

## Development

### Project Structure
```
quantumbay-admin/
├── middleware/          # Custom middleware
├── models/             # Mongoose models
├── public/             # Static assets (CSS, JS, images)
├── routes/             # Route handlers
├── views/              # EJS templates
├── app.js              # Main application file
├── package.json        # Dependencies and scripts
└── README.md           # This file
```

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC License - see package.json for details

## Support

For support, email support@quantumbay.com or create an issue in the repository.