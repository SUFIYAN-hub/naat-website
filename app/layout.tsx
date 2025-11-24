import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AudioPlayer from "@/components/audio/AudioPlayer";
import Analytics from "@/components/shared/Analytics";  // ⭐ ADD THIS

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Naat Sharif - Beautiful Islamic Naats & Kalams",
    template: "%s | Naat Sharif",
  },
  description:
    "Listen to authentic Islamic Naats, Hamd, and Kalams following Ahle Sunnat Wal Jamaat tradition. Stream high-quality naats from renowned Naat Khawan.",
  keywords: [
    "naat",
    "islamic naats",
    "hamd",
    "manqabat",
    "kalam",
    "naat sharif",
    "ahle sunnat",
    "naat khawan",
    "owais raza qadri",
    "islamic songs",
    "punjabi naats",
    "urdu naats",
  ],
  authors: [{ name: "Naat Sharif" }],
  creator: "Naat Sharif",
  publisher: "Naat Sharif",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://your-domain.com",
    siteName: "Naat Sharif",
    title: "Naat Sharif - Beautiful Islamic Naats & Kalams",
    description:
      "Listen to authentic Islamic Naats following Ahle Sunnat Wal Jamaat tradition.",
    images: [
      {
        url: "/images/backgrounds/kaaba.jpg",
        width: 1200,
        height: 630,
        alt: "Naat Sharif - Islamic Naats",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Naat Sharif - Beautiful Islamic Naats & Kalams",
    description:
      "Listen to authentic Islamic Naats following Ahle Sunnat Wal Jamaat tradition.",
    images: ["/images/backgrounds/kaaba.jpg"],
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

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Urdu Font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* Canonical Tag */}
        <link rel="canonical" href="https://your-domain.com" />
      </head>

      <body className={`${inter.variable} antialiased pb-32`}>
        <Analytics />    {/* ⭐ Analytics added properly */}
        {children}
        <AudioPlayer />
      </body>
    </html>
  );
}
