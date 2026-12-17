
import "./globals.css";

export const metadata = {
  title: "PhoneScope | Global Mobile Price Checker",
  description: "Explore mobile prices and specifications worldwide."
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
