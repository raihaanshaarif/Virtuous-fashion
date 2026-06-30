import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import Brands1 from "@/components/sections/brands/Brands1";
import Brands4 from "@/components/sections/brands/Brands4";
import Contact2 from "@/components/sections/contacts/Contact2";
import Cta from "@/components/sections/cta/Cta";
import HeroInner from "@/components/sections/hero/HeroInner";
import History1 from "@/components/sections/history/History1";
import PricingPlan from "@/components/sections/pricing-plan/PricingPlan";
import ServicesPrimary from "@/components/sections/services/ServicesPrimary";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

export const metadata = {
	title: "Services",
	description:
		"Explore Virtuous Fashion's comprehensive apparel sourcing and garment production services in Bangladesh. From design to delivery, we handle it all.",
	openGraph: {
		title: "Services | Virtuous Fashion",
		description:
			"Explore Virtuous Fashion's comprehensive apparel sourcing and garment production services in Bangladesh.",
		url: "https://virtuousfashion.com/services",
	},
	twitter: {
		title: "Services | Virtuous Fashion",
		description:
			"Explore Virtuous Fashion's comprehensive apparel sourcing and garment production services in Bangladesh.",
	},
	alternates: {
		canonical: "https://virtuousfashion.com/services",
	},
};

export default function Services() {
	return (
		<div>
			<BackToTop />
			<Header />
			<Header isStickyHeader={true} />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />
						<HeroInner title={"Services"} text={"Services"} />
						<ServicesPrimary />
						<History1 />
						{/* <Contact2 /> */}
						{/* <PricingPlan type={3} /> */}
						<Brands4 type={2} />
						<Cta />
					</main>
					<Footer />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
