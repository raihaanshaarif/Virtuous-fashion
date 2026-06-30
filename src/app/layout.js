import { Mona_Sans } from "next/font/google";
import "react-range-slider-input/dist/style.css";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import "./assets/css/animate.min.css";
import "./assets/css/bexon-icons.css";
import "./assets/css/bootstrap.min.css";
import "./assets/css/font-awesome-pro.min.css";
import "./assets/css/glightbox.min.css";
import "./assets/css/meanmenu.css";
import "./assets/css/nice-select2.css";
import "./assets/css/odometer-theme-default.css";
import "./globals.scss";

const bodyFont = Mona_Sans({
	variable: "--tj-ff-body",
	subsets: ["latin"],
	weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
	style: ["normal", "italic"],
	display: "swap",
});
const headingFont = Mona_Sans({
	variable: "--tj-ff-heading",
	subsets: ["latin"],
	weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
	style: ["normal", "italic"],
	display: "swap",
});

const siteUrl = "https://virtuousfashion.com";

export const metadata = {
	title: {
		default:
			"Virtuous Fashion | Apparel Sourcing & Garment Production Partner in Bangladesh",
		template: "%s | Virtuous Fashion",
	},
	description:
		"Virtuous Fashion is a trusted apparel sourcing and garment production partner based in Dhaka, Bangladesh. We specialize in high-quality RMG manufacturing for global brands.",
	keywords: [
		"apparel sourcing Bangladesh",
		"garment manufacturer Bangladesh",
		"clothing production Dhaka",
		"Virtuous Fashion",
		"apparel supply chain",
		"Bangladesh garment factory",
		"fashion sourcing partner",
		"RMG Bangladesh",
		"readymade garment export",
		"wholesale clothing manufacturer Bangladesh",
	],
	metadataBase: new URL(siteUrl),
	alternates: {
		canonical: siteUrl,
	},
	openGraph: {
		title:
			"Virtuous Fashion | Apparel Sourcing & Garment Production Partner in Bangladesh",
		description:
			"Virtuous Fashion is a trusted apparel sourcing and garment production partner based in Dhaka, Bangladesh. We connect global brands with premium Bangladeshi manufacturing.",
		url: siteUrl,
		siteName: "Virtuous Fashion",
		images: [
			{
				url: "/opengraph.png",
				width: 1200,
				height: 630,
				alt: "Virtuous Fashion - Apparel Sourcing & Production Partner in Bangladesh",
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title:
			"Virtuous Fashion | Apparel Sourcing & Garment Production Partner in Bangladesh",
		description:
			"Virtuous Fashion is a trusted apparel sourcing and garment production partner based in Dhaka, Bangladesh.",
		images: ["/opengraph.png"],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	icons: {
		icon: "/favicon.ico",
	},
	other: {
		"geo.region": "BD-13",
		"geo.placename": "Dhaka",
		"geo.position": "23.8103;90.4125",
		ICBM: "23.8103, 90.4125",
	},
};

const jsonLd = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: "Virtuous Fashion",
	url: siteUrl,
	logo: `${siteUrl}/opengraph.png`,
	description:
		"Apparel sourcing and garment production partner in Bangladesh.",
	address: {
		"@type": "PostalAddress",
		streetAddress: "House# 281/B, Road# 19/C, NEW DOHS, MOHAKHALI",
		addressLocality: "Dhaka",
		addressRegion: "Dhaka",
		postalCode: "1206",
		addressCountry: "BD",
	},
	contactPoint: {
		"@type": "ContactPoint",
		telephone: "+880-1819186117",
		contactType: "customer service",
		email: "info@virtuousfashion.com",
	},
	sameAs: [
		"https://virtuousfashion.com",
	],
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" data-scroll-behavior="smooth" dir="ltr">
			<body className={`${bodyFont.variable} ${headingFont.variable}`}>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
				{children}
			</body>
		</html>
	);
}
