import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import NaatDetailClient from "@/components/naats/NaatDetailClient";
import { getNaatBySlug } from "@/lib/api/naats";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// ----------------------
// ⭐ Dynamic Metadata SEO
// ----------------------
export async function generateMetadata(
  { params }: PageProps
): Promise<Metadata> {
  const { slug } = await params;
  const naat = await getNaatBySlug(slug);

  if (!naat) {
    return {
      title: "Naat Not Found | Naat Sharif",
      description: "This naat does not exist in our database.",
    };
  }

  return {
    title: `${naat.title} - ${naat.naat_khawan?.name || "Naat Sharif"}`,
    description:
      naat.description ||
      `Listen to ${naat.title} by ${
        naat.naat_khawan?.name || "Unknown"
      }. A beautiful Islamic Naat following the Ahle Sunnat Wal Jamaat tradition.`,

    keywords: [
      naat.title,
      naat.title_urdu || "",
      naat.naat_khawan?.name || "",
      "naat",
      "islamic naat",
      "kalam",
      "hamd",
      naat.category?.name || "",
      "ahle sunnat wal jamaat",
    ],

    openGraph: {
      title: `${naat.title} - ${naat.naat_khawan?.name}`,
      description:
        naat.description || `Listen to the beautiful naat ${naat.title}.`,
      type: "music.song",
      url: `https://your-domain.com/naats/${slug}`,
      images: [
        {
          url: naat.thumbnail_url || "/images/backgrounds/kaaba.jpg",
          width: 1200,
          height: 630,
          alt: `${naat.title} thumbnail`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `${naat.title} - ${naat.naat_khawan?.name}`,
      description:
        naat.description || `Listen to the beautiful naat ${naat.title}.`,
      images: [naat.thumbnail_url || "/images/backgrounds/kaaba.jpg"],
    },
  };
}

// ----------------------
// ⭐ Main Naat Page
// ----------------------
export default async function NaatPage({ params }: PageProps) {
  const { slug } = await params;
  const naat = await getNaatBySlug(slug);

  if (!naat) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <NaatDetailClient naat={naat} />
      <Footer />
    </div>
  );
}
