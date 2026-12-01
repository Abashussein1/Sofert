import "./globals.css";

export const metadata = {
  title: "سُفرتي | دليلك للمطاعم",
  description: "منصة المطاعم والطلبات في الكوت",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
