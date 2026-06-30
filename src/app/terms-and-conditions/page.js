import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import Cta from "@/components/sections/cta/Cta";
import HeroInner from "@/components/sections/hero/HeroInner";
import TermsAndConditionsPrimary from "@/components/sections/registration/TermsAndConditionsPrimary";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

export const metadata = {
	title: "Terms and Conditions",
	description:
		"Read the Terms and Conditions of Virtuous Fashion. Understand the policies governing your use of our apparel sourcing and garment production services.",
	openGraph: {
		title: "Terms and Conditions | Virtuous Fashion",
		description:
			"Read the Terms and Conditions governing Virtuous Fashion's apparel sourcing and garment production services.",
		url: "https://virtuousfashion.com/terms-and-conditions",
	},
	twitter: {
		title: "Terms and Conditions | Virtuous Fashion",
		description:
			"Read the Terms and Conditions governing Virtuous Fashion's apparel sourcing and garment production services.",
	},
	alternates: {
		canonical: "https://virtuousfashion.com/terms-and-conditions",
	},
};

export default function TermsAndConditions() {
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
							title={"Terms and Conditions"}
							text={"Terms and Conditions"}
						/>
						<TermsAndConditionsPrimary />
						<Cta />
					</main>
					<Footer />
				</div>
			</div>
			<ClientWrapper />
		</div>
	);
}
