import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meet Rakholiya - Full-Stack Developer",
  description:
    "Full-stack developer specializing in building scalable CRM systems. Love traveling, meeting new people, and learning about different cultures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Meet Rakholiya - Full-Stack Developer</title>
        <meta
          name="description"
          content="Full-stack developer specializing in building scalable CRM systems. Love traveling, meeting new people, and learning about different cultures."
        />
        <meta name="author" content="Meet Rakholiya" />

        <meta
          property="og:title"
          content="Meet Rakholiya - Full-Stack Developer"
        />
        <meta
          property="og:description"
          content="Full-stack developer specializing in building scalable CRM systems. Love traveling, meeting new people, and learning about different cultures."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://lovable.dev/opengraph-image-p98pqg.png"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@meet587" />
        <meta
          name="twitter:image"
          content="https://lovable.dev/opengraph-image-p98pqg.png"
        />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans font-[400] tracking-normal text-base leading-[1.875] antialiased">
        {children}
      </body>
    </html>
  );
}
