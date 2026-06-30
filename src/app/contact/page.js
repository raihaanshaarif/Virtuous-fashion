import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import Contact3 from "@/components/sections/contacts/Contact3";
import ContactTop from "@/components/sections/contacts/ContactTop";
import Cta from "@/components/sections/cta/Cta";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

export const metadata = {
	title: "Contact Us",
	description:
		"Get in touch with Virtuous Fashion. Reach us by phone at +8801819186117, email at info@virtuousfashion.com, or visit our office in Dhaka, Bangladesh.",
	openGraph: {
		title: "Contact Us | Virtuous Fashion",
		description:
			"Get in touch with Virtuous Fashion. Contact our team in Dhaka, Bangladesh for apparel sourcing and garment production inquiries.",
		url: "https://virtuousfashion.com/contact",
	},
	twitter: {
		title: "Contact Us | Virtuous Fashion",
		description:
			"Get in touch with Virtuous Fashion. Contact our team in Dhaka, Bangladesh for apparel sourcing inquiries.",
	},
	alternates: {
		canonical: "https://virtuousfashion.com/contact",
	},
};

export default function Contact() {
	return (
		<div>
			<BackToTop />
			<Header />
			<Header isStickyHeader={true} />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />
						<HeroInner title={"Contact Us"} text={"Contact Us"} />
						<ContactTop />
						<Contact3 />
						<Cta />
					</main>
					<Footer />
				</div>
			</div>
			<ClientWrapper />
		</div>
	);
}
