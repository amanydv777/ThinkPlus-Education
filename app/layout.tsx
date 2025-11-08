import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ThinkPlus Education - CAT, IPMAT, CLAT Preparation",
  description: "Expert-led courses for CAT, IPMAT, CLAT and more. Learn from IIM graduates with personalized mentoring and proven success rates.",
  keywords: "CAT preparation, IPMAT, CLAT, IIM, management entrance, online courses",
  openGraph: {
    title: "ThinkPlus Education - Transform Your Future",
    description: "Expert-led courses for competitive exams with personalized mentoring",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
