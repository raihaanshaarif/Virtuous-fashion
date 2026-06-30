import Image from "next/image";

const AboutVision = () => {
	return (
		<section className="tj-about-section section-gap">
			<div className="container">
				<div className="row">
					<div className="col-xl-6 col-lg-6 order-lg-1 order-1">
						<div className="about-content-area">
							<div className="sec-heading">
								<span
									className="sub-title wow fadeInUp"
									data-wow-delay=".3s"
								>
									<i className="tji-box"></i>Our Vision
								</span>
								<h2 className="sec-title title-anim">
									Redefining Global Apparel Sourcing with{" "}
									<span>Innovation & Integrity.</span>
								</h2>
							</div>
							<div
								className="wow fadeInUp"
								data-wow-delay=".4s"
								style={{ marginBottom: "20px" }}
							>
								<p
									style={{
										color: "var(--tj-color-text-body)",
										lineHeight: "1.8",
										marginBottom: "15px",
									}}
								>
									Our vision is to redefine the global landscape of apparel
									sourcing by establishing ourselves as the most trusted,
									innovative, and reliable buying house in South Asia. We aim to
									elevate the standard of manufacturing in Bangladesh by
									consistently setting new benchmarks for quality, supply chain
									transparency, and sustainable production practices.
								</p>
								<p
									style={{
										color: "var(--tj-color-text-body)",
										lineHeight: "1.8",
									}}
								>
									Looking to the future, we strive to foster a manufacturing
									environment where premium quality and corporate social
									responsibility go hand in hand. Ultimately, we envision a
									future built on long-term, risk-free partnerships that achieve
									two primary goals:
								</p>
							</div>
							<div
								className="about-bottom-area"
								style={{ marginTop: "10px" }}
							>
								<div
									className="mission-vision-box wow fadeInLeft"
									data-wow-delay=".5s"
									style={{ flex: "1" }}
								>
									<ul className="list-items">
										<li>
											<i className="tji-list"></i>
											<strong>Global Brand Growth:</strong> Providing
											international fashion brands with a rock-solid
											manufacturing foundation that allows them to scale their
											businesses with absolute confidence.
										</li>
										<li>
											<i className="tji-list"></i>
											<strong>Industry Transformation:</strong> Championing
											ethical labor environments, minimizing environmental
											impact, and contributing meaningfully to the positive
											global perception of the Bangladeshi garment industry.
										</li>
									</ul>
								</div>
							</div>
						</div>
					</div>
					<div className="col-xl-6 col-lg-6 order-lg-2 order-2">
						<div
							className="about-img-area style-2 wow fadeInRight"
							data-wow-delay=".3s"
						>
							<div className="about-img overflow-hidden">
								<Image
									data-speed=".8"
									src="/images/about/about-2.webp"
									alt="Our Vision"
									width={591}
									height={639}
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default AboutVision;