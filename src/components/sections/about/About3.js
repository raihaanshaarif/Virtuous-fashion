import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import Image from "next/image";
const About3 = ({ type }) => {
	return (
		<section className="tj-about-section-2 section-gap section-gap-x">
			<div className="container">
				<div className="row">
					<div className="col-xl-6 col-lg-6 order-lg-1 order-2">
						<div
							className="about-img-area style-2 wow fadeInLeft"
							data-wow-delay=".3s"
						>
							<div className="about-img overflow-hidden">
								<Image
									data-speed=".8"
									src="/images/about/about-5.webp"
									alt=""
									width={591}
									height={639}
								/>
							</div>
							
						</div>
					</div>
					<div className="col-xl-6 col-lg-6 order-lg-2 order-1">
						<div className="about-content-area">
							<div className={`sec-heading ${type === 2 ? "" : "style-3"}`}>
								<span className="sub-title wow fadeInUp" data-wow-delay=".3s">
									<i className="tji-box"></i>Get to Know Us
								</span>
								<h2 className="sec-title title-anim">
									{type === 2 ? (
										<>
											Driving Excellence in Apparel Sourcing and Sustainable Manufacturing <span>Worldwide.</span>
										</>
									) : (
										"Driving Excellence in Apparel Sourcing and Sustainable Manufacturing Worldwide."
									)}
								</h2>
							</div>
						</div>
						<div className="about-bottom-area">
							<div
								className="mission-vision-box wow fadeInLeft"
								data-wow-delay=".5s"
							>
								<h4 className="title">Our Mission</h4>
								<p className="desc">
									Our mission is to empower global fashion brands by providing transparent, ethical, and highly efficient garment sourcing solutions from Bangladesh. We handle the complexities of manufacturing so you can focus on scaling your brand.
								</p>
								<ul className="list-items">
									<li>
										<i className="tji-list"></i>Ethical Sourcing
									</li>
									<li>
										<i className="tji-list"></i>Uncompromising Quality
									</li>
									<li>
										<i className="tji-list"></i>End-to-End Solutions
									</li>
								</ul>
							</div>
							<div
								className="mission-vision-box wow fadeInRight"
								data-wow-delay=".5s"
							>
								<h4 className="title">Our Vision</h4>
								<p className="desc">
									Our vision is to be the most trusted buying house in Bangladesh, recognized worldwide for elevating manufacturing standards, driving sustainability, and delivering exceptional fashion products.
								</p>
								<ul className="list-items">
									<li>
										<i className="tji-list"></i>Global Reliability
									</li>
									<li>
										<i className="tji-list"></i>Supply Chain Transparency
									</li>
									<li>
										<i className="tji-list"></i>Long-Term Partnerships
									</li>
								</ul>
							</div>
						</div>
						<div className="about-btn-area wow fadeInUp" data-wow-delay=".5s">
							<ButtonPrimary text={"Learn More About Us"} url={"/about"} />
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
		</section>
	);
};

export default About3;
