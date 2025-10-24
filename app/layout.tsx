import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

// Poppins - Single font family for entire website
// See TYPOGRAPHY_DESIGN_SYSTEM.md for complete typography guidelines
const poppins = Poppins({ 
  weight: ['400', '600', '700'],  // Only approved weights: normal, semibold, bold
  subsets: ["latin"],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Sapientury - India's Premier EdTech Ecosystem | Building True Engineers",
  description: "IIM-Bangalore incubated EdTech startup transforming engineering education with SapienLMS, hands-on learning programs, and career success platform Freshtern. $200K funded | 10,000+ students | 200+ startups | 45+ universities.",
  keywords: ["EdTech India", "SapienLMS", "Engineering Education", "Freshtern", "Sapientury", "IIM Bangalore", "Arduino Learning", "Student Internships"],
  authors: [{ name: "Sapientury" }],
  openGraph: {
    title: "Sapientury - Building True Engineers, Not Just Degree-Holders",
    description: "India's only complete EdTech ecosystem - From digital transformation to career success",
    url: "https://sapientury.com",
    siteName: "Sapientury",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sapientury - India's Premier EdTech Ecosystem",
    description: "Transforming engineering education since 2020",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} font-sans antialiased bg-neutral-50 text-neutral-900`}>
        {children}
      </body>
    </html>
  );
}
