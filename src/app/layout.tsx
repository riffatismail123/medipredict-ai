import "./globals.css";

export const metadata = {
  title: "MediPredict AI",
  description: "AI-powered disease risk assessment platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
