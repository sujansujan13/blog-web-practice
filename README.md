# Blog Web Application

A modern, full-stack blog platform built with Next.js 15, featuring server-side data fetching, secure authentication, and robust data management.

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Database ORM:** Prisma
- **Database:** Neon PostgreSQL (Serverless)
- **Authentication:** Clerk
- **Form Validation:** Zod
- **Image Management:** Cloudinary
- **Styling:** Tailwind CSS & shadcn/ui

## 📁 Key Features & Architecture

- **Next.js Server Actions:** Handles core operations like article creation and user interactions (likes) securely on the server without standalone API routes.
- **Dynamic Routing:** Implements parametric routing (`/articles/[id]`) to dynamically fetch and display individual posts.
- **Role-Based Views:** Contains a dedicated `/dashboard` layout isolated from the public blog shell for admin operations.
- **Robust Type Safety:** Validates request schemas utilizing Zod to ensure end-to-end data integrity.

## 🛠️ Getting Started

### 1. Clone the repository
```bash
git clone [https://github.com/your-username/blog-web-practice.git](https://github.com/your-username/blog-web-practice.git)
cd blog-web-practice
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a .env file in the root directory and add your credentials:
```ts
Code snippet
DATABASE_URL=""
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=""
CLERK_SECRET_KEY=""
CLONIDARY_URL=""
```

### 4. Database Setup
Run migrations to sync your Prisma schema with your Neon Postgres database:
```Bash
npx prisma db push
```

### 5. Run the local development server
```Bash
npm run dev
```
