import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import PortfolioImageGrid from "@/components/layout/main/PortfolioImageGrid";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import getPortfolio from "@/libs/getPortfolio";
import { notFound } from "next/navigation";

const items = getPortfolio();

export async function generateMetadata({ params }) {
	const { id } = await params;
	const currentItem = items?.find(({ id: id1 }) => id1 === parseInt(id));

	if (!currentItem) {
		return {
			title: "Portfolio Not Found",
		};
	}

	const { title } = currentItem;

	return {
		title: title,
		description: `Explore ${title} — a premium apparel product manufactured by Virtuous Fashion in Dhaka, Bangladesh. High-quality garment sourcing and production.`,
		openGraph: {
			title: `${title} | Virtuous Fashion`,
			description: `Explore ${title} — a premium apparel product manufactured by Virtuous Fashion in Dhaka, Bangladesh.`,
			url: `https://virtuousfashion.com/portfolios/${id}`,
			images: currentItem.img
				? [
						{
							url: currentItem.img,
							width: 500,
							height: 500,
							alt: title,
						},
				  ]
				: undefined,
		},
		twitter: {
			title: `${title} | Virtuous Fashion`,
			description: `Explore ${title} — a premium apparel product by Virtuous Fashion.`,
		},
		alternates: {
			canonical: `https://virtuousfashion.com/portfolios/${id}`,
		},
	};
}

export default async function PortfolioDetails({ params }) {
	const { id } = await params;

	const currentItem = items?.find(({ id: id1 }) => id1 === parseInt(id));
	if (!currentItem) {
		notFound();
	}
	const { title } = currentItem || {};
	return (
		<div>
			<BackToTop />
			<Header />
			<Header isStickyHeader={true} />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />
						<HeroInner
							title={title ? title : "Portfolio details"}
							text={title ? title : "Portfolio details"}
							breadcrums={[{ name: "Portfolio", path: "/portfolios" }]}
							noNeedTitleAnim={true}
						/>
						<PortfolioImageGrid portfolioId={parseInt(id)} />
					</main>
					<Footer />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
export async function generateStaticParams() {
	return items?.map(({ id }) => ({ id: id.toString() }));
}
