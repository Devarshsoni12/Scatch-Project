# Scatch

A full-stack e-commerce web application for bags built with Node.js, Express, MongoDB (Mongoose), and EJS.

## Features

- **User Authentication & Authorization**:
  - Register (`/users/register`) and login (`/users/login`) with `bcrypt` password hashing and JWT cookies (`jsonwebtoken`).
  - Route protection via `isLoggedIn` middleware (`middlewares/isLoggedIn.js`) using the `token` cookie.
  - Flash notifications (`connect-flash` + `express-session`) for auth errors and cart/product actions.
- **Shop & Shopping Cart**:
  - Browse products on `/shop` with custom card styling (`bgColor`, `panelColor`, `textColor`) and Base64-rendered product images.
  - Add items to a user's cart (`/addToCart/:id`) and view itemized price breakdowns (MRP, discount, ₹20 platform fee, free shipping) on `/cart`.
- **Owner / Admin Product Management**:
  - Create a single owner account via `POST /owners/create` when `NODE_ENV=development`.
  - Admin product creation page (`/owners/admin`) with image upload stored in MongoDB as a `Buffer` via `multer` memory storage (`POST /products/create`).

## Tech Stack

- **Backend**: Node.js, Express (`^5.1.0`), Mongoose (`^8.14.2`), EJS (`^3.1.10`)
- **Auth & Sessions**: `bcrypt`, `jsonwebtoken`, `cookie-parser`, `express-session`, `connect-flash`
- **Uploads & Config**: `multer` (memory storage), `dotenv`, `config`, `debug`
- **Database**: MongoDB (`scatchproject` database)

## Project Structure

```text
Scatch_Project/
├── app.js                         # Express app setup, middleware, routes, server (port 8000)
├── package.json                   # Project metadata and dependencies
├── package-lock.json
├── config/
│   ├── development.json           # MongoDB URI configuration
│   ├── keys.js                    # JWT key export
│   ├── mongooseConnection.js      # Mongoose connection to MongoDB
│   └── multerConfig.js            # Multer memory storage configuration
├── controllers/
│   └── authController.js          # Register, login, and logout handlers
├── middlewares/
│   └── isLoggedIn.js              # JWT cookie verification middleware
├── models/
│   ├── ownerModel.js              # Owner schema
│   ├── productModel.js            # Product schema (image Buffer, pricing, colors)
│   └── userModel.js               # User schema (cart refs, orders)
├── routes/
│   ├── index.js                   # Home, shop, cart, addToCart routes
│   ├── ownersRouter.js            # Owner creation and /owners/admin view
│   ├── productsRouter.js          # Product creation with image upload
│   └── usersRouter.js             # User auth routes (/register, /login, /logout)
├── utils/
│   └── generateToken.js           # JWT token generator
├── public/
│   └── images/                    # Sample bag images
└── views/                         # EJS templates (index, shop, cart, createProducts, etc.)
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (with `npm`)
- [MongoDB](https://www.mongodb.com/) running locally on `mongodb://127.0.0.1:27017` (configured in `config/development.json`)

### Installation

```bash
git clone https://github.com/Devarshsoni12/Scatch-Project.git
cd Scatch-Project
npm install
```

### Environment Variables

Create a `.env` file in the project root with:

```env
JWT_KEY=your_jwt_secret
EXPRESS_SESSION_SECRET=your_session_secret
```

### Running the Application

Start the server on port `8000`:

```bash
node app.js
```

For development mode (enables `POST /owners/create` and optional Mongoose debug logs):

```powershell
# PowerShell
$env:NODE_ENV="development"
$env:DEBUG="development:mongoose"
node app.js
```

Then open `http://localhost:8000` in your browser.

## Routes Overview

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | Login and registration page |
| `POST` | `/users/register` | Register a new user |
| `POST` | `/users/login` | Log in an existing user |
| `GET` | `/users/logout` | Clear auth cookie and redirect home |
| `GET` | `/shop` | Browse all products (protected) |
| `GET` | `/cart` | View user cart and price breakdown (protected) |
| `GET` | `/addToCart/:id` | Add a product to the user's cart (protected) |
| `POST` | `/owners/create` | Create owner account (`NODE_ENV=development` only) |
| `GET` | `/owners/admin` | Admin create-product page |
| `POST` | `/products/create` | Upload and create a new product |
