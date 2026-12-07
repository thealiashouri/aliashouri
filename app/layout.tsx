import type { Metadata } from "next";
import "./globals.css";
import { iransans } from "@/lib/fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://aliashouri.ir"),
  title: {
    default: "علی آشوری | توسعه‌دهنده وب و طراح سایت",
    template: "%s | علی آشوری",
  },
  description:
    "علی آشوری | توسعه‌دهنده وب، مهندس نرم‌افزار و طراح سایت. طراحی و توسعه سایت‌های مدرن، فروشگاهی، شرکتی و اختصاصی با Next.js، React و Django. نمونه‌کارهای واقعی و آماده همکاری.",
  keywords: [
    "علی آشوری",
    "علی آشوری طراح سایت",
    "علی آشوری توسعه‌دهنده وب",
    "طراحی سایت",
    "طراحی سایت حرفه‌ای",
    "توسعه‌دهنده وب",
    "برنامه نویس وب",
    "Next.js",
    "React",
    "Django",
    "ساخت سایت",
    "طراح سایت ایران",
    "نمونه کار طراحی سایت",
    "ali ashouri",
    "aliashouri",
  ],
  authors: [{ name: "علی آشوری", url: "https://aliashouri.ir" }],
  creator: "علی آشوری",
  publisher: "علی آشوری",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "https://aliashouri.ir",
    siteName: "علی آشوری",
    title: "علی آشوری | توسعه‌دهنده وب و طراح سایت",
    description:
      "علی آشوری | توسعه‌دهنده وب و طراح سایت. ساخت سایت‌های مدرن، سریع و حرفه‌ای. مشاهده نمونه‌کارها و تماس برای همکاری.",
    images: [
      {
        url: "/hero-banner.jpg",
        width: 1200,
        height: 630,
        alt: "علی آشوری - توسعه‌دهنده وب",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "علی آشوری | توسعه‌دهنده وب و طراح سایت",
    description:
      "توسعه‌دهنده وب و طراح سایت حرفه‌ای. نمونه‌کارهای واقعی و آماده همکاری.",
    images: ["/hero-banner.jpg"],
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
  alternates: {
    canonical: "https://aliashouri.ir",
  },
  verification: {
    // اگر کدهای Search Console یا Bing داری اینجا بذار
    // google: "YOUR_GOOGLE_VERIFICATION_CODE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "علی آشوری",
    alternateName: ["Ali Ashouri", "aliashouri"],
    url: "https://aliashouri.ir",
    image: "https://aliashouri.ir/hero-banner.jpg",
    jobTitle: "توسعه‌دهنده وب و مهندس نرم‌افزار",
    description:
      "توسعه‌دهنده وب، طراح سایت و مهندس نرم‌افزار متخصص در Next.js، React، Django و طراحی رابط کاربری مدرن.",
    sameAs: [
      "https://aliashouri.ir",
    ],
    knowsAbout: [
      "Web Development",
      "Next.js",
      "React",
      "Django",
      "UI/UX Design",
      "Full-stack Development",
    ],
    worksFor: {
      "@type": "Organization",
      name: "علی آشوری - طراحی و توسعه وب",
    },
  };

  return (
    <html lang="fa" dir="rtl" className={iransans.className}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
