import { SanityLive } from "@/sanity/lib/live";
import { ClerkProvider } from "@clerk/nextjs";
// import StoreHydration from "@/store/StoreHydration";
import Providers from "./providers";
import StoreHydration from "@/store/Zustand/StoreHydration";
import { Toaster } from "sonner";

function AppLayout({ children }) {
  return (
    <ClerkProvider>
      <StoreHydration />
      <Providers>{children}</Providers>
      <SanityLive />
      <Toaster richColors/>
    </ClerkProvider>
  );
}

export default AppLayout;

// Store Provider is the entry provider for redux app to connect.