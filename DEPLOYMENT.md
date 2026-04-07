# Deployment Guide

This guide provides the necessary steps to deploy the Conninter platform to **Vercel** (Frontend) and **Railway** or **Render** (Backend).

## 🚀 Frontend: Vercel

1.  **Connect Repository**: Go to [Vercel](https://vercel.com/new) and import your repository.
2.  **Configure Framework**: Select **Next.js**.
3.  **Root Directory**: Set it to `apps/web`.
4.  **Environment Variables**: Add the following:
    - `NEXT_PUBLIC_API_URL`: `https://your-backend-url.railway.app/api`
    - `NEXT_PUBLIC_SANITY_PROJECT_ID`: `sor7rfbm`
    - `NEXT_PUBLIC_SANITY_DATASET`: `production`
    - `SANITY_API_TOKEN`: *(Get from your Sanity dashboard)*
    - `NEXTAUTH_SECRET`: *(A random string for session security)*
    - `NEXTAUTH_URL`: `https://your-frontend-url.vercel.app`

## ⚙️ Backend: Railway or Render

1.  **Select Directory**: When deploying, point the platform to the `apps/backend` folder.
2.  **Build/Start Command**:
    - Build: `npm install`
    - Start: `node server.js`
3.  **Environment Variables**:
    - `PORT`: `5000` (or as required by the platform)
    - `MONGODB_URI`: `mongodb+srv://...` (Your MongoDB Atlas connection string)
    - `JWT_SECRET`: *(A secure random string)*
    - `FRONTEND_URL`: `https://your-frontend-url.vercel.app`

## 🔗 Connection Checklist
- [ ] Ensure `NEXT_PUBLIC_API_URL` in Vercel points to the deployed Backend URL.
- [ ] Ensure `FRONTEND_URL` in the Backend points to the deployed Vercel URL (for CORS).
