# 🛒 বাজার দর | BazarDor

**Know today's market prices at a glance!**

BazarDor is a Bengali-focused market price tracking web application that helps users explore daily product prices, check price changes, compare prices across markets, and make informed shopping decisions.

🌐 **Live Demo:** [bazar-dor-recent.vercel.app](https://bazar-dor-recent.vercel.app/)

## ✨ Key Features

- 📊 **Market Price Updates:** Explore product prices and daily price changes, with a live scrolling price ticker.
- 📈 **Price Movers:** See which products went up and which went down today, right on the home page.
- 🛍️ **Product Categories:** Browse products by category (rice, lentils, oil, vegetables, fish, meat, eggs and dairy, spices).
- ↕️ **Price Sorting:** Sort products by price (low to high or high to low) and by the biggest rise or fall.
- 🏪 **Market-wise Prices:** View the lowest, highest and average price of a product, with a table of prices in every market and division.
- 🇧🇩 **Fully Bangla:** Dates, numbers and units (কেজি, লিটার, ডজন) are shown in Bangla.
- 🔐 **Authentication:** Sign up and sign in using email/password and social login (Google).
- 👤 **User Profile:** Access a protected profile page, view account details and update your name.
- 🍞 **Toast Notifications:** Clear feedback for sign in, sign up, sign out and profile updates.
- 📱 **Responsive Design:** Enjoy a user-friendly interface on mobile, tablet, and desktop.
- ⚡ **Loading Skeletons:** Display loading placeholders while product data is loading.
- 🚫 **Error Handling:** Provide appropriate not-found pages for unavailable products or categories.

## 🛠️ Technologies Used

- **Next.js** — React framework for web applications (App Router, `cacheComponents`)
- **React** — Component-based user interfaces
- **TypeScript** — Type-safe development
- **Tailwind CSS** — Responsive styling
- **Better Auth** — Authentication and session management
- **MongoDB** — Database for user accounts and sessions
- **React Icons** — Icons
- **React Hot Toast** — Toast notifications
- **React Marquee Text** — Scrolling price ticker
- **Vercel** — Deployment and hosting

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/tarekcodes62/A7-Bazar-Dor.git
```

### 2. Navigate to the project

```bash
cd A7-Bazar-Dor
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root (next to `package.json`, not inside `src`) and add the environment variables required by your project.

Example:

```bash
MONGODB_URI=your-mongodb-connection-string

BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your-secret-key

GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

> **Note:** Never commit your secret keys or `.env.local` file to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Build the project

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── proxy.ts                       # route protection
├── app/
│   ├── page.tsx                   # home page
│   ├── products/                  # all products
│   ├── category/[categoryId]/     # products in one category
│   ├── productDetails/[detailId]/ # product with market prices
│   ├── profile/                   # user profile
│   ├── sign-in/ and sign-up/      # authentication pages
│   ├── not-found.tsx              # custom 404 page
│   └── components/                # reusable UI components
└── lib/                           # auth, database and Bangla helpers
```

## 🔌 Data Source

Prices come from the public Bazardor API:

- `GET /api/bazardor/categories`
- `GET /api/bazardor/products`
- `GET /api/bazardor/products?category=<slug>`
- `GET /api/bazardor/products/<id>`

Base URL: `https://openapi.programming-hero.com`

## 🌐 Deployment

The application is deployed on Vercel.

**Live Demo:** https://bazar-dor-recent.vercel.app/

To deploy your own copy:

1. Push the project to GitHub and import it in Vercel.
2. Add every variable from `.env.local` under **Project → Settings → Environment Variables**, with `BETTER_AUTH_URL` set to your live URL.
3. Add `https://<your-domain>/api/auth/callback/google` as an authorized redirect URI in Google Cloud Console.
4. Allow `0.0.0.0/0` under Network Access in MongoDB Atlas.
5. Redeploy after changing environment variables.

## 🎯 Project Purpose

BazarDor aims to make everyday market price information easier to access through a simple, responsive, and Bengali-friendly web application.

---

Developed with ❤️ using Next.js