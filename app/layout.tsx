
// import type { Metadata } from "next";
// import "./global.css";

// export const metadata: Metadata = {
//   metadataBase: new URL("https://www.nosowild.com"),
//   title: {
//     default: "Nosowild | Find Your Wild",
//     template: "%s | Nosowild",
//   },
//   description:
//     "Discover curated treks, camping experiences and outdoor adventures with Nosowild. Find your next unforgettable journey.",
//   keywords: [
//     "Nosowild",
//     "trekking",
//     "camping",
//     "adventure travel",
//     "Himalayan treks",
//     "outdoor experiences",
//   ],
//   openGraph: {
//     title: "Nosowild | Find Your Wild",
//     description:
//       "Curated treks, wild escapes and unforgettable journeys.",
//     type: "website",
//     siteName: "Nosowild",
//   },
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body>{children}</body>
//     </html>
//   );
// }



// import type { Metadata } from "next";
// import "./global.css";

// export const metadata: Metadata = {
//   title: "Nosowild | Find Your Wild",
//   description:
//     "Curated treks, wild escapes, and unforgettable journeys. Nosowild is coming soon.",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body>{children}</body>
//     </html>
//   );
// }



import "./global.css";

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
