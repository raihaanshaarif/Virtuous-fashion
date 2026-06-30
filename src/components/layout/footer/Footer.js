import Link from "next/link";
import getNavItems from "@/libs/getNavItems";

const Footer = () => {
	const navItems = getNavItems();

	const servicesItem = navItems.find((item) => item.id === 9);
	const services = servicesItem?.submenu || [];

	const quickLinks = [
		{ name: "Home", path: "/" },
		{ name: "About Us", path: "/about" },
		{ name: "Services", path: "/services" },
		{ name: "Contact", path: "/contact" },
		
	];

	return (
		<footer className="tj-footer-section footer-1 section-gap-x">
			<div className="footer-main-area">
				<div className="container">
					<div className="row justify-content-between">
						<div className="col-xl-3 col-lg-4 col-md-6">
							<div className="footer-widget wow fadeInUp" data-wow-delay=".1s">
								<div className="footer-logo">
									<Link href="/">
										<img src="/images/logos/logo.webp" alt="Logos" />
									</Link>
								</div>
								<div className="footer-text">
									<p>
										Connecting international fashion brands with Bangladesh's premier garment manufacturing sector. Quality, compliance, and reliability from concept to container.
									</p>
								</div>
							</div>
						</div>
						<div className="col-xl-3 col-lg-4 col-md-6">
							<div
								className="footer-widget widget-nav-menu wow fadeInUp"
								data-wow-delay=".3s"
							>
								<h5 className="title">Products</h5>
								<ul>
									{services.length > 0 ? (
										services.map((service) => (
											<li key={service.id}>
												<Link href={service.path}>{service.name}</Link>
											</li>
										))
									) : (
										<>
											<li>
												<Link href="/portfolios/1">Men Sweat Shirt</Link>
											</li>
											<li>
												<Link href="/portfolios/8">Men T-shirt</Link>
											</li>
											<li>
												<Link href="/portfolios/11">Women T-Shirts</Link>
											</li>
											<li>
												<Link href="/portfolios/1">Women Sweat Shirt</Link>
											</li>
										</>
									)}
								</ul>
							</div>
						</div>
						<div className="col-xl-2 col-lg-4 col-md-6">
							<div
								className="footer-widget widget-nav-menu wow fadeInUp"
								data-wow-delay=".5s"
							>
								<h5 className="title">Quick Links</h5>
								<ul>
									{quickLinks.map((link, index) => (
										<li key={index}>
											<Link href={link.path}>{link.name}</Link>
										</li>
									))}
								</ul>
							</div>
						</div>
						<div className="col-xl-4 col-lg-5 col-md-6">
							<div
								className="footer-widget widget-subscribe wow fadeInUp"
								data-wow-delay=".7s"
							>
								<h3 className="title">Subscribe to Our Newsletter.</h3>
								<div className="subscribe-form">
									<form action="#">
										<input
											type="email"
											name="email"
											placeholder="Enter email"
										/>
										<button type="submit">
											<i className="tji-plane"></i>
										</button>
										<label htmlFor="agree">
											<input id="agree" type="checkbox" />
											Agree to our{" "}
											<Link href="/terms-and-conditions">
												Terms & Condition?
											</Link>
										</label>
									</form>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="tj-copyright-area">
				<div className="container">
					<div className="row">
						<div className="col-12">
							<div className="copyright-content-area">
								<div className="footer-contact">
									<ul>
										<li>
											<Link href="tel:+8801819186117">
												<span className="icon">
													<i className="tji-phone-2"></i>
												</span>
												<span className="text">+8801819186117</span>
											</Link>
										</li>
										<li>
											<Link href="mailto:info@virtuousfashion.com">
												<span className="icon">
													<i className="tji-envelop-2"></i>
												</span>
												<span className="text">info@virtuousfashion.com</span>
											</Link>
										</li>
									</ul>
								</div>
								<div className="social-links">
									<ul>
										<li>
											<Link href="https://www.facebook.com/" target="_blank">
												<i className="fa-brands fa-facebook-f"></i>
											</Link>
										</li>
										<li>
											<Link href="https://www.instagram.com/" target="_blank">
												<i className="fa-brands fa-instagram"></i>
											</Link>
										</li>
										<li>
											<Link href="https://x.com/" target="_blank">
												<i className="fa-brands fa-x-twitter"></i>
											</Link>
										</li>
										<li>
											<Link href="https://www.linkedin.com/" target="_blank">
												<i className="fa-brands fa-linkedin-in"></i>
											</Link>
										</li>
									</ul>
								</div>
								<div className="copyright-text">
									<p>
										&copy; 2026&nbsp;
										<Link
											href="https://www.facebook.com/raihaansharif/"
											target="_blank"
										>
											Virtuous Fashion
										</Link>{" "}
										All right reserved
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="bg-shape-1">
				<img src="/images/shape/pattern-2.svg" alt="" />
			</div>
			<div className="bg-shape-2">
				<img src="/images/shape/pattern-3.svg" alt="" />
			</div>
		</footer>
	);
};

export default Footer;
