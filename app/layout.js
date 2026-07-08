import "./globals.css";

export const metadata = {
  title: "TripAI",
  description: "Persönlicher KI-Reiseplaner"
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
