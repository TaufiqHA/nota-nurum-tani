# Invoice API Documentation

## Base URL
```
http://localhost:8000/api
```

## Authentication
Most endpoints require authentication using Sanctum tokens. Include the token in the Authorization header:
```
Authorization: Bearer {token}
```

---

## Invoices API

### List All Invoices
**GET** `/api/invoices`

#### Description
Retrieve a paginated list of all invoices, ordered by creation date (descending).

#### Headers
```
Accept: application/json
Authorization: Bearer {token}
```

#### Query Parameters
- `page` (optional): Page number for pagination (default: 1)
- `per_page` (optional): Number of records per page (default: 10)

#### Response
```json
{
  "data": [
    {
      "id": 1,
      "invoice_number": "INV-2026-001",
      "customer_name": "John Doe",
      "invoice_date": "2026-02-07",
      "subtotal": "1000.00",
      "discount": "50.00",
      "tax": "95.00",
      "total": "995.00",
      "payment_method": "Credit Card",
      "status": "paid",
      "note": "Thank you for your business",
      "created_at": "2026-02-07T10:30:00.000000Z",
      "updated_at": "2026-02-07T10:30:00.000000Z"
    }
  ],
  "links": {
    "first": "http://localhost:8000/api/invoices?page=1",
    "last": "http://localhost:8000/api/invoices?page=1",
    "prev": null,
    "next": null
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 1,
    "links": [...],
    "path": "http://localhost:8000/api/invoices",
    "per_page": 10,
    "to": 1,
    "total": 1
  }
}
```

### Get Single Invoice
**GET** `/api/invoices/{id}`

#### Description
Retrieve a specific invoice by ID.

#### Path Parameters
- `id` (required): The ID of the invoice to retrieve

#### Headers
```
Accept: application/json
Authorization: Bearer {token}
```

#### Response
```json
{
  "id": 1,
  "invoice_number": "INV-2026-001",
  "customer_name": "John Doe",
  "invoice_date": "2026-02-07",
  "subtotal": "1000.00",
  "discount": "50.00",
  "tax": "95.00",
  "total": "995.00",
  "payment_method": "Credit Card",
  "status": "paid",
  "note": "Thank you for your business",
  "created_at": "2026-02-07T10:30:00.000000Z",
  "updated_at": "2026-02-07T10:30:00.000000Z"
}
```

### Create New Invoice
**POST** `/api/invoices`

#### Description
Create a new invoice.

#### Headers
```
Content-Type: application/json
Accept: application/json
Authorization: Bearer {token}
```

#### Request Body
```json
{
  "invoice_number": "INV-2026-002",
  "customer_name": "Jane Smith",
  "invoice_date": "2026-02-07",
  "subtotal": 1500.00,
  "discount": 100.00,
  "tax": 140.00,
  "total": 1540.00,
  "payment_method": "Bank Transfer",
  "status": "pending",
  "note": "Payment due in 30 days"
}
```

#### Validation Rules
- `invoice_number`: required, string, max:255, unique
- `customer_name`: required, string, max:255
- `invoice_date`: required, date
- `subtotal`: required, numeric, min:0
- `discount`: required, numeric, min:0
- `tax`: required, numeric, min:0
- `total`: required, numeric, min:0
- `payment_method`: required, string, max:255
- `status`: required, string, max:255
- `note`: optional, string

#### Response (201 Created)
```json
{
  "id": 2,
  "invoice_number": "INV-2026-002",
  "customer_name": "Jane Smith",
  "invoice_date": "2026-02-07",
  "subtotal": "1500.00",
  "discount": "100.00",
  "tax": "140.00",
  "total": "1540.00",
  "payment_method": "Bank Transfer",
  "status": "pending",
  "note": "Payment due in 30 days",
  "created_at": "2026-02-07T11:00:00.000000Z",
  "updated_at": "2026-02-07T11:00:00.000000Z"
}
```

### Update Invoice
**PUT/PATCH** `/api/invoices/{id}`

#### Description
Update an existing invoice.

#### Path Parameters
- `id` (required): The ID of the invoice to update

#### Headers
```
Content-Type: application/json
Accept: application/json
Authorization: Bearer {token}
```

#### Request Body
```json
{
  "invoice_number": "INV-2026-002",
  "customer_name": "Jane Smith",
  "invoice_date": "2026-02-07",
  "subtotal": 1600.00,
  "discount": 100.00,
  "tax": 150.00,
  "total": 1650.00,
  "payment_method": "Bank Transfer",
  "status": "paid",
  "note": "Payment received"
}
```

#### Validation Rules
Same as create endpoint, with the exception that invoice_number uniqueness check excludes the current record.

#### Response
```json
{
  "id": 2,
  "invoice_number": "INV-2026-002",
  "customer_name": "Jane Smith",
  "invoice_date": "2026-02-07",
  "subtotal": "1600.00",
  "discount": "100.00",
  "tax": "150.00",
  "total": "1650.00",
  "payment_method": "Bank Transfer",
  "status": "paid",
  "note": "Payment received",
  "created_at": "2026-02-07T11:00:00.000000Z",
  "updated_at": "2026-02-07T12:00:00.000000Z"
}
```

### Delete Invoice
**DELETE** `/api/invoices/{id}`

#### Description
Delete an existing invoice.

#### Path Parameters
- `id` (required): The ID of the invoice to delete

#### Headers
```
Accept: application/json
Authorization: Bearer {token}
```

#### Response (204 No Content)
Empty response body.

---

## Invoice Items API

### List All Invoice Items
**GET** `/api/invoice-items`

#### Description
Retrieve a paginated list of all invoice items, ordered by creation date (descending). Includes related invoice data.

#### Headers
```
Accept: application/json
Authorization: Bearer {token}
```

#### Query Parameters
- `page` (optional): Page number for pagination (default: 1)
- `per_page` (optional): Number of records per page (default: 10)

#### Response
```json
{
  "data": [
    {
      "id": 1,
      "invoice_id": 1,
      "product_name": "Premium Fertilizer",
      "active_ingredient": "Nitrogen Phosphorus Potassium",
      "unit": "kg",
      "price": "50.00",
      "qty": 20,
      "subtotal": "1000.00",
      "created_at": "2026-02-07T10:30:00.000000Z",
      "updated_at": "2026-02-07T10:30:00.000000Z",
      "invoice": {
        "id": 1,
        "invoice_number": "INV-2026-001",
        "customer_name": "John Doe",
        "invoice_date": "2026-02-07",
        "subtotal": "1000.00",
        "discount": "50.00",
        "tax": "95.00",
        "total": "995.00",
        "payment_method": "Credit Card",
        "status": "paid",
        "note": "Thank you for your business",
        "created_at": "2026-02-07T10:30:00.000000Z",
        "updated_at": "2026-02-07T10:30:00.000000Z"
      }
    }
  ],
  "links": {
    "first": "http://localhost:8000/api/invoice-items?page=1",
    "last": "http://localhost:8000/api/invoice-items?page=1",
    "prev": null,
    "next": null
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 1,
    "links": [...],
    "path": "http://localhost:8000/api/invoice-items",
    "per_page": 10,
    "to": 1,
    "total": 1
  }
}
```

### Get Single Invoice Item
**GET** `/api/invoice-items/{id}`

#### Description
Retrieve a specific invoice item by ID, including related invoice data.

#### Path Parameters
- `id` (required): The ID of the invoice item to retrieve

#### Headers
```
Accept: application/json
Authorization: Bearer {token}
```

#### Response
```json
{
  "id": 1,
  "invoice_id": 1,
  "product_name": "Premium Fertilizer",
  "active_ingredient": "Nitrogen Phosphorus Potassium",
  "unit": "kg",
  "price": "50.00",
  "qty": 20,
  "subtotal": "1000.00",
  "created_at": "2026-02-07T10:30:00.000000Z",
  "updated_at": "2026-02-07T10:30:00.000000Z",
  "invoice": {
    "id": 1,
    "invoice_number": "INV-2026-001",
    "customer_name": "John Doe",
    "invoice_date": "2026-02-07",
    "subtotal": "1000.00",
    "discount": "50.00",
    "tax": "95.00",
    "total": "995.00",
    "payment_method": "Credit Card",
    "status": "paid",
    "note": "Thank you for your business",
    "created_at": "2026-02-07T10:30:00.000000Z",
    "updated_at": "2026-02-07T10:30:00.000000Z"
  }
}
```

### Create New Invoice Item
**POST** `/api/invoice-items`

#### Description
Create a new invoice item.

#### Headers
```
Content-Type: application/json
Accept: application/json
Authorization: Bearer {token}
```

#### Request Body
```json
{
  "invoice_id": 2,
  "product_name": "Organic Pesticide",
  "active_ingredient": "Pyrethrin",
  "unit": "liter",
  "price": 75.00,
  "qty": 10,
  "subtotal": 750.00
}
```

#### Validation Rules
- `invoice_id`: required, must exist in invoices table
- `product_name`: required, string, max:255
- `active_ingredient`: optional, string, max:255
- `unit`: required, string, max:50
- `price`: required, numeric, min:0
- `qty`: required, integer, min:1
- `subtotal`: required, numeric, min:0

#### Response (201 Created)
```json
{
  "id": 2,
  "invoice_id": 2,
  "product_name": "Organic Pesticide",
  "active_ingredient": "Pyrethrin",
  "unit": "liter",
  "price": "75.00",
  "qty": 10,
  "subtotal": "750.00",
  "created_at": "2026-02-07T11:30:00.000000Z",
  "updated_at": "2026-02-07T11:30:00.000000Z"
}
```

### Update Invoice Item
**PUT/PATCH** `/api/invoice-items/{id}`

#### Description
Update an existing invoice item.

#### Path Parameters
- `id` (required): The ID of the invoice item to update

#### Headers
```
Content-Type: application/json
Accept: application/json
Authorization: Bearer {token}
```

#### Request Body
```json
{
  "product_name": "Organic Pesticide - Updated",
  "price": 80.00,
  "qty": 15,
  "subtotal": 1200.00
}
```

#### Validation Rules
- `invoice_id`: optional, if provided must exist in invoices table
- `product_name`: optional, if provided must be string, max:255
- `active_ingredient`: optional, string, max:255
- `unit`: optional, if provided must be string, max:50
- `price`: optional, if provided must be numeric, min:0
- `qty`: optional, if provided must be integer, min:1
- `subtotal`: optional, if provided must be numeric, min:0

#### Response
```json
{
  "id": 2,
  "invoice_id": 2,
  "product_name": "Organic Pesticide - Updated",
  "active_ingredient": "Pyrethrin",
  "unit": "liter",
  "price": "80.00",
  "qty": 15,
  "subtotal": "1200.00",
  "created_at": "2026-02-07T11:30:00.000000Z",
  "updated_at": "2026-02-07T12:00:00.000000Z"
}
```

### Delete Invoice Item
**DELETE** `/api/invoice-items/{id}`

#### Description
Delete an existing invoice item.

#### Path Parameters
- `id` (required): The ID of the invoice item to delete

#### Headers
```
Accept: application/json
Authorization: Bearer {token}
```

#### Response (204 No Content)
Empty response body.

---

## Error Responses

### Validation Errors
**Status Code:** 422 Unprocessable Entity
```json
{
  "message": "The invoice number field is required.",
  "errors": {
    "invoice_number": [
      "The invoice number field is required."
    ]
  }
}
```

### Not Found
**Status Code:** 404 Not Found
```json
{
  "message": "Resource not found."
}
```

### Unauthorized
**Status Code:** 401 Unauthorized
```json
{
  "message": "Unauthenticated."
}
```

### Server Error
**Status Code:** 500 Internal Server Error
```json
{
  "message": "Server error occurred."
}
```