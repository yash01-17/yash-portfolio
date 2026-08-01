import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yash Gajare | Video Editor",
  description:
    "Yash Gajare - Video Editor from Pune, India. Cinematic storytelling, smooth transitions, and professional video editing services.",
  keywords: [
    "video editor",
    "cinematic editing",
    "yash gajare",
    "video editor pune",
    "video editing india",
  ],
  authors: [{ name: "Yash Gajare" }],
  openGraph: {
    title: "Yash Gajare | Video Editor",
    description:
      "Turning frames into feelings — Cinematic storytelling with smooth transitions and purposeful cuts.",
    type: "website",
    url: "https://yashgajare.com",
    images: ["/Image-124.jpg"],
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎬</text></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/dist/tabler-icons.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
