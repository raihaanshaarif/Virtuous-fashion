import Image from "next/image";

const AboutMission = () => {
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
									src="/images/about/about-1.webp"
									alt="Our Mission"
									width={591}
									height={639}
								/>
							</div>
						</div>
					</div>
					<div className="col-xl-6 col-lg-6 order-lg-2 order-1">
						<div className="about-content-area">
							<div className="sec-heading">
								<span
									className="sub-title wow fadeInUp"
									data-wow-delay=".3s"
								>
									<i className="tji-box"></i>Our Mission
								</span>
								<h2 className="sec-title title-anim">
									Empowering Global Fashion Through Ethical{" "}
									<span>Sourcing Excellence.</span>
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
									At our core, our mission is to serve as the ultimate bridge
									between global fashion brands and the immense manufacturing
									potential of Bangladesh. We empower international buyers by
									providing a fully transparent, highly ethical, and seamless
									sourcing ecosystem. We understand that manufacturing overseas
									can carry complexities and risks, which is why we take complete
									ownership of the supply chain on your behalf. We act not just
									as a sourcing agent, but as your dedicated, on-the-ground
									extension in South Asia.
								</p>
								<p
									style={{
										color: "var(--tj-color-text-body)",
										lineHeight: "1.8",
									}}
								>
									By managing every detail of the production lifecycle, our goal
									is to eliminate friction and protect your brand's
									reputation. Our day-to-day mission focuses on:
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
											<strong>Strategic Matchmaking:</strong> Aligning your
											specific product needs with highly vetted,
											compliance-certified factories capable of flawless
											execution.
										</li>
										<li>
											<i className="tji-list"></i>
											<strong>End-to-End Management:</strong> Overseeing
											everything from raw material procurement and sample
											development to complex export logistics and freight
											forwarding.
										</li>
										<li>
											<i className="tji-list"></i>
											<strong>Uncompromising Quality:</strong> Deploying on-site
											inspection teams to enforce strict AQL standards, ensuring
											every garment shipped meets your exact specifications,
											timeline, and budget.
										</li>
									</ul>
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
		</section>
	);
};

export default AboutMission;