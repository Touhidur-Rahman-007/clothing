import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://yourfashionbrand.com"),
  title: {
    default: "Maison | Luxury Clothing & Timeless Style",
    template: "%s | Maison Fashion",
  },
  description:
    "Discover Maison's exclusive collection of luxury clothing. Premium fabrics, timeless designs, and sustainable fashion for the modern individual. Spring/Summer 2025 Collection.",
  keywords: [
    "luxury clothing",
    "fashion brand",
    "designer wear",
    "premium fashion",
    "sustainable clothing",
    "modern style",
    "haute couture",
    "Maison fashion",
    "Paris fashion",
    "artisanal fashion",
    "eco-friendly fashion",
    "conscious luxury",
  ],
  authors: [{ name: "Maison Fashion" }],
  creator: "Maison Fashion",
  publisher: "Maison Fashion",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourfashionbrand.com",
    siteName: "Maison Fashion",
    title: "Maison | Luxury Clothing & Timeless Style",
    description: "Premium fabrics, timeless designs, sustainable fashion. Discover our Spring/Summer 2025 Collection.",
    images: [
      {
        url: "/og-fashion.jpg",
        width: 1200,
        height: 630,
        alt: "Maison Fashion Collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maison Fashion | Luxury Clothing",
    description: "Premium fabrics, timeless designs, sustainable fashion.",
    images: ["/twitter-fashion.jpg"],
    creator: "@yourfashionbrand",
  },
  alternates: {
    canonical: "https://yourfashionbrand.com",
  },
  verification: {
    google: "verification_token",
    yandex: "verification_token",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Montserrat:wght@200;300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
