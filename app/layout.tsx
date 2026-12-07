import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const display = Fredoka({ variable: "--font-display", subsets: ["latin"], weight: ["500", "600", "700"] });
const body = Nunito({ variable: "--font-body", subsets: ["latin"], weight: ["500", "700", "800"] });

export const metadata: Metadata = {
  title: "Apartment",
  description: "A tiny life sim set in a 3D scan of a real apartment. Boss the roommate around.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#f6d9b8",
};

// Amplitude analytics: page views, sessions and clicks. It loads only on ericblo.com, so local copies and direct *.vercel.app visits aren't counted.
const amplitudeSnippet = `
(function () {
  if (!/(^|\\.)ericblo\\.com$/.test(location.hostname)) return;
  var key = '02de41719874ec00ad0fc3c40b1419ae';
  var s = document.createElement('script');
  s.src = 'https://cdn.amplitude.com/script/' + key + '.js';
  s.async = true;
  s.onload = function () {
    window.amplitude.init(key, { fetchRemoteConfig: true, autocapture: true });
  };
  document.head.appendChild(s);
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Script id="amplitude" strategy="afterInteractive">{amplitudeSnippet}</Script>
      </body>
    </html>
  );
}
