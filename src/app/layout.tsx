import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Shri Gajanan Multispeciality Clinic | Best Dentist in Nagpur",
    template: "%s | Shri Gajanan Multispeciality Clinic",
  },
  description:
    "Premium multispeciality clinic in Nagpur offering Dental, Hair, Skin & Laser treatments. Book your appointment today with experienced specialists Dr. Ankit Chichghare & Dr. Rajnandini Lohakare.",
  keywords: [
    "Best Dentist in Nagpur",
    "Dental Clinic in Nagpur",
    "Hair PRP in Nagpur",
    "Skin Clinic in Nagpur",
    "Hair Transplant Nagpur",
    "Laser Clinic Nagpur",
    "Cosmetic Dentist Nagpur",
    "Root Canal Nagpur",
    "Dental Implant Nagpur",
    "Skin Treatment Nagpur",
    "Shri Gajanan Clinic",
    "Hudkeshwar Dental Clinic",
    "Manewada Skin Clinic",
  ],
  authors: [{ name: "Shri Gajanan Multispeciality Clinic" }],
  creator: "Shri Gajanan Multispeciality Clinic",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Shri Gajanan Multispeciality Clinic",
    title: "Shri Gajanan Multispeciality Clinic | Best Dentist in Nagpur",
    description:
      "Premium multispeciality clinic in Nagpur — Dental, Hair, Skin & Laser treatments by experienced specialists.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Shri Gajanan Multispeciality Clinic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shri Gajanan Multispeciality Clinic | Nagpur",
    description: "Premium Dental, Hair, Skin & Laser clinic in Nagpur",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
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
      className={`${playfair.variable} ${inter.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalClinic",
              name: "Shri Gajanan Multispeciality Clinic",
              description:
                "Premium multispeciality clinic in Nagpur offering Dental, Hair, Skin & Laser treatments",
              url: process.env.NEXT_PUBLIC_APP_URL,
              telephone: "+918623950983",
              address: [
                {
                  "@type": "PostalAddress",
                  streetAddress: "Plot No. 3, Parthi Layout, Tajeshwar Nagar, Hudkeshwar Naka",
                  addressLocality: "Nagpur",
                  addressRegion: "Maharashtra",
                  postalCode: "440034",
                  addressCountry: "IN",
                },
              ],
              medicalSpecialty: ["Dentistry", "Dermatology", "Trichology", "Cosmetic Surgery"],
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                  opens: "10:00",
                  closes: "21:00",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-white dark:bg-[#08111e] text-[#0a1628] dark:text-white antialiased">
        {children}
      </body>
    </html>
  );
}
