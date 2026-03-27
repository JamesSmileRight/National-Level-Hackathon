import "../globals.css";
import FirebaseInitializer from "../components/FirebaseInitializer";

export const metadata = {
  title: "WattWise - Smart IoT Monitoring for IT Offices",
  description:
    "Real-time electricity and air quality monitoring for tech companies. We install IoT sensors in your office and give you a live dashboard to track energy, plug loads, and indoor air quality.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-cream text-stone-800">
        <FirebaseInitializer />
        {children}
      </body>
    </html>
  );
}