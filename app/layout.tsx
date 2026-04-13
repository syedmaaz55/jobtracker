import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./context/AuthContext"; // 1. Import AuthProvider

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JobTracker | Manage Your Career",
  description: "Track your job applications and interview progress.",
  // --- YAHAN CHANGE KAREIN ---
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="%232563eb"/><text x="50%" y="65%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" fill="white" font-style="italic" font-size="60">JT</text></svg>',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning={true}
    >
      <body 
        className="min-h-screen bg-background text-foreground flex flex-col"
        suppressHydrationWarning={true}
      >
        {/* 2. Poore app ko AuthProvider se wrap karna lazmi hai */}
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}