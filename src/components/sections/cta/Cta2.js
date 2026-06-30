import Link from "next/link";

const Cta2 = () => {
	return (
		<section className="tj-cta-section h7-cta section-gap-x">
			<div className="container-fluid">
				<div className="row">
					<div className="col-12">
						<div className="container">
							<div className="row">
								<div className="col-12">
									<div className="cta-area h7-cta-inner">
										<div className="cta-content">
											<h2 className="title text-anim">
												Reach Out To Our Team
											</h2>
											<div
											
											>
												<a
													href="mailto:info@virtuousfashion.com"
													style={{
														display: "inline-flex",
														alignItems: "center",
														justifyContent: "center",
														gap: "20px",
														fontSize: "30px",
														border: "4px solid #fff",
														padding: "10px 20px",
														borderRadius: "20px",
													}}
												>
													<i className="fal fa-envelope" style={{ fontSize: "30px" }}></i>
													<span>info@virtuousfashion.com</span>
												</a>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="bg-shape-3">
				<img src="/images/shape/shape-blur.svg" alt="" />
			</div>
		</section>
	);
};

export default Cta2;
