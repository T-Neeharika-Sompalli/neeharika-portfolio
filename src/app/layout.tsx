import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neeharika Sompalli — Applied AI/ML Engineer",
  description:
    "Graduate Researcher & Applied AI/ML Engineer building production-grade ML systems. Python, TensorFlow, Azure, AWS, NLP, Computer Vision.",
  keywords: [
    "ML Engineer",
    "AI Engineer",
    "Data Scientist",
    "TensorFlow",
    "Python",
    "Azure",
    "AWS",
    "NLP",
    "Deep Learning",
  ],
  openGraph: {
    title: "Neeharika Sompalli — Applied AI/ML Engineer",
    description: "Building ML pipelines that move from research to production.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise">{children}</body>
    </html>
  );
}
