import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata = {
  title: "Dealdrop - Never Miss a Price Drop",
  description:
    "Track product prices across e-commerce sites and get alerts on price drops",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}

        <Toaster richColors />
      </body>
    </html>
  );
}