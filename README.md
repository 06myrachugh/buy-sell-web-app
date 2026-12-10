# Campus Buy & Sell

A buy-and-sell marketplace for IIIT Hyderabad students, built with React, Node.js, Express and MongoDB.

## What it does

- **Accounts:** registration is limited to `@students.iiit.ac.in` and `@research.iiit.ac.in` addresses. Sign in with email and password (checked with reCAPTCHA) or through IIIT CAS. Sessions use a JWT that lasts 24 hours.
- **Listings:** sellers post items with stock, categories and images, which are stored on Cloudinary.
- **Search:** filter by name, category and price. Item pages show reviews and other items from the same category.
- **Cart and checkout:** checkout creates one order per cart item, each with its own one-time code.
- **Handover:** the buyer gives the code to the seller, who enters it to close the order. The server keeps only a salted HMAC of the code.
- **Reviews:** buyers rate sellers on the items they ordered.
- **Chatbot:** a Gemini assistant that keeps a separate conversation for each signed-in user.

## Layout

```
backend/
  server.js        Express app and route mounting
  routes/          one router per feature
  controllers/     request handlers
  models/          Mongoose schemas for users, items, carts, orders and reviews
  middleware/      JWT check
  utils/           Cloudinary setup and helpers
frontend/
  src/pages/       login, register, search, item, cart, orders, sell, profile
  src/components/  navigation, search widgets, chatbot
```

## Running it locally

You need Node.js, a MongoDB database, a Cloudinary account, a Gemini API key and a reCAPTCHA v2 key pair.

```bash
cd backend
npm install
cp .env.example .env   # then fill in the values
npm start

cd ../frontend
npm install
npm start
```

The front end expects the API on `http://localhost:4000`, so keep `PORT=4000`. For your own reCAPTCHA keys, put the site key in `frontend/src/pages/LoginPage.js` and the secret in `.env`.

| Setting | Used for |
|---|---|
| `MONGO_URI` | database connection |
| `JWT_SECRET` | signing login tokens |
| `RECAPTCHA_SECRET` | checking the login CAPTCHA |
| `CLOUD_NAME`, `CLOUD_KEY`, `CLOUD_KEY_SECRET` | Cloudinary image uploads |
| `GOOGLE_API_KEY` | chatbot |
| `GEMINI_MODEL` | optional, defaults to `gemini-3.8-flash` |
| `PORT` | API port |

## API

| Prefix | Routes |
|---|---|
| `/register` | `POST /api/add` |
| `/login` | `POST /api/auth`, `GET /api/auth/cas/callback` |
| `/profile` | `GET /get`, `PUT /update` |
| `/search` | `GET /api/get_all`, `GET /api/get_categories` |
| `/item` | `GET /api/:item_id`, `/api/:item_id/recommend`, `/api/:item_id/reviews` |
| `/list` | `POST /api/add` |
| `/mycart` | `GET /api/get_items`, `POST /api/add_item`, `/api/reduce_item`, `/api/remove_item`, `/api/checkout` |
| `/orders` | `GET /api/get_bought`, `/api/get_sold`, `/api/get_seller_orders`, `POST /api/close/:order_id`, `/api/cancel/:order_id` |
| `/reviews` | `POST /create` |
| `/chatbot` | `POST /api/chat` |
