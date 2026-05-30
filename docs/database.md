# Database Schema

## Firestore Collections

### users
```
{
  uid: string (document ID)
  email: string
  name: string
  phone: string
  address: string
  createdAt: timestamp
  updatedAt: timestamp
}
```

### companies
```
{
  id: string (document ID)
  name: string
  email: string
  phone: string
  address: string
  registrationNumber: string
  status: string (active/inactive)
  createdAt: timestamp
  updatedAt: timestamp
}
```

### buses
```
{
  id: string (document ID)
  companyId: string
  name: string
  registrationNumber: string
  totalSeats: number
  type: string (standard/deluxe/sleeper)
  amenities: array
  createdAt: timestamp
  updatedAt: timestamp
}
```

### routes
```
{
  id: string (document ID)
  from: string
  to: string
  distance: number (km)
  duration: number (hours)
  stops: array
  createdAt: timestamp
  updatedAt: timestamp
}
```

### bookings
```
{
  id: string (document ID)
  userId: string
  busId: string
  routeId: string
  departureDate: timestamp
  returnDate: timestamp
  passengers: number
  totalPrice: number
  status: string (pending/confirmed/cancelled)
  createdAt: timestamp
  updatedAt: timestamp
}
```

### tickets
```
{
  id: string (document ID)
  bookingId: string
  ticketNumber: string
  passengerName: string
  seatNumber: string
  status: string (active/used/cancelled)
  generatedAt: timestamp
}
```

### payments
```
{
  id: string (document ID)
  bookingId: string
  userId: string
  amount: number
  currency: string
  method: string (card/upi/wallet)
  stripeId: string
  status: string (pending/completed/failed)
  createdAt: timestamp
  updatedAt: timestamp
}
```
