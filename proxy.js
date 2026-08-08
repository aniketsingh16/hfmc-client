import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// /shop/cart stays public on purpose — a guest should be able to build a
// cart and only be asked to sign in when they actually place the order
// (/api/checkout returns a 401 the cart page surfaces as a message).
const isProtectedRoute = createRouteMatcher([
  // "/api/webhooks/clerk",
  "/shop/success",
  "/orders",
  "/orders/(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for Clerk's auto-proxy path
    '/__clerk/:path*',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};