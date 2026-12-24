// Self-hosted fonts (bundled via @fontsource — no external Google Fonts request)

import "@fontsource/manrope/300.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";

import "./globals.css";
import "./ui.css";
import AiAssistant from "../components/AiAssistant";
import LangManager from "../components/LangManager";

export const metadata = {
  title: "Bismillah Golden Homes Limited | Land Property & Ready Flats, Uttara Dhaka",
  description:
    "Bismillah Golden Homes Limited — land property (share and ready flat sales). Prime location, trusted developer, quality living, secure investment. Uttara, Dhaka.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}<AiAssistant /><LangManager /></body>
    </html>
  );
}
