# E-Commerce Backend System

Simple beginner-level backend built with Node.js, Express.js, MongoDB, and Mongoose.

## Folder Structure

```text
project/
│
├── server.js
├── config/
│   └── db.js
│
├── models/
│   ├── User.js
│   ├── Product.js
│   └── Order.js
│
├── controllers/
│   ├── userController.js
│   ├── productController.js
│   └── orderController.js
│
├── routes/
│   ├── userRoutes.js
│   ├── productRoutes.js
│   └── orderRoutes.js
│
├── package.json
├── .env
└── .env.example
```

## Install Dependencies

```bash
npm install
```

## Run the Project

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

## Environment File

Create a `.env` file like this:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
```

## Package Dependencies

- express
- mongoose
- dotenv
- nodemon

## API Routes

### User Module

- `POST /api/users`
- `GET /api/users`
- `GET /api/users/:id`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

### Product Module

- `POST /api/products`
- `GET /api/products`
- `GET /api/products/:id`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

### Order Module

- `POST /api/orders`
- `GET /api/orders`
- `GET /api/orders/:id`
- `GET /api/orders/user/:userId`

## Sample JSON Request Bodies

### Create User

```json
{
  "name": "Nishant Kumar",
  "email": "nishant@example.com"
}
```

### Create Product

```json
{
  "name": "Laptop",
  "price": 75000,
  "stock": 10
}
```

### Create Order

```json
{
  "userId": "665f1c9b7a8a1b0012345678",
  "productId": "665f1ca57a8a1b0012345679",
  "quantity": 2
}
```

## Example Postman Requests

### User Module

- Create User: `POST http://localhost:5000/api/users`
- Get All Users: `GET http://localhost:5000/api/users`
- Get User By ID: `GET http://localhost:5000/api/users/:id`
- Update User: `PUT http://localhost:5000/api/users/:id`
- Delete User: `DELETE http://localhost:5000/api/users/:id`

### Product Module

- Create Product: `POST http://localhost:5000/api/products`
- Get All Products: `GET http://localhost:5000/api/products`
- Get Product By ID: `GET http://localhost:5000/api/products/:id`
- Update Product: `PUT http://localhost:5000/api/products/:id`
- Delete Product: `DELETE http://localhost:5000/api/products/:id`

### Order Module

- Create Order: `POST http://localhost:5000/api/orders`
- Get All Orders: `GET http://localhost:5000/api/orders`
- Get Order By ID: `GET http://localhost:5000/api/orders/:id`
- Get Orders By User: `GET http://localhost:5000/api/orders/user/:userId`

## Notes

- Orders populate both user and product details when fetched.
- MongoDB uses ObjectId references between users, products, and orders.
- This project is intentionally simple and beginner friendly.
