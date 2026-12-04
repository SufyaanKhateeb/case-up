import type { Metadata } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import { PortfolioRuntime } from "@/components/portfolio/runtime";
import { portfolio } from "@/content/portfolio";
import { sharingDescription, sharingImage, sharingTitle } from "@/lib/social-metadata";

const funnel = localFont({ src: "../public/fonts/FunnelDisplay.ttf", variable: "--font-funnel", display: "swap", weight: "300 800" });

export const metadata: Metadata = {
	title: { default: `${portfolio.name} — ${portfolio.title}`, template: `%s — ${portfolio.name}` },
	metadataBase: new URL(portfolio.siteUrl),
  description: sharingDescription,
  openGraph: { type: "website", locale: "en_US", siteName: `${portfolio.name} — Portfolio`, title: sharingTitle, description: sharingDescription, url: portfolio.siteUrl, images: [sharingImage] },
  twitter: { card: "summary_large_image", title: sharingTitle, description: sharingDescription, images: [sharingImage.url] },
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={funnel.variable}>
				<a className="skip-link" href="#main">Skip to content</a>
				<PortfolioRuntime>{children}</PortfolioRuntime>
			</body>
		</html>
	);
}
