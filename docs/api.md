# Projectwalls API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user

### Companies
- `GET /companies` - Get all companies
- `GET /companies/:id` - Get company by ID
- `POST /companies` - Create new company (Admin only)
- `PUT /companies/:id` - Update company (Admin only)
- `DELETE /companies/:id` - Delete company (Admin only)

### Buses
- `GET /buses` - Get all buses
- `GET /buses/:id` - Get bus by ID
- `POST /buses` - Create new bus
- `PUT /buses/:id` - Update bus
- `DELETE /buses/:id` - Delete bus

### Routes
- `GET /routes` - Get all routes
- `GET /routes/:id` - Get route by ID
- `POST /routes` - Create new route
- `PUT /routes/:id` - Update route
- `DELETE /routes/:id` - Delete route

### Bookings
- `GET /bookings/:id` - Get booking by ID
- `GET /bookings/user/:userId` - Get user's bookings
- `POST /bookings` - Create new booking
- `POST /bookings/:id/cancel` - Cancel booking

### Tickets
- `GET /tickets/:id` - Get ticket by ID
- `GET /tickets/booking/:bookingId` - Get tickets by booking
- `POST /tickets` - Create new ticket

### Payments
- `POST /payments/process` - Process payment
- `POST /payments/confirm` - Confirm payment
- `GET /payments/status/:id` - Get payment status

## Response Format

All responses are in JSON format:

### Success Response
```json
{
  "id": "123",
  "data": "..."
}
```

### Error Response
```json
{
  "error": "Error message"
}
```
