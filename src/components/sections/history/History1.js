"use client"
import Image from "next/image";
import { useRef } from "react";

const History1 = () => {
	const history = [
		{
			title: "SOURCING",
			desc: "We locate the manufacturing unit depending on the customer's expectations and requirements to the ethics, quality, fashion and price.",
			images: [
				"/images/history/history-1.webp",
				"/images/history/history-2.webp",
			],
			year: "First Step",
		},
		{
			title: "SAMPLING",
			desc: "We are pleased to arrange development/product samples to the clients at our own cost to ensure meeting the requirements of order selections, color, fitting, fabric and style of the seasons.",
			images: [
				"/images/history/history-3.webp",
				"/images/history/history-4.webp",
			],
			year: "Second Step",
		},
		{
			title: "INSPECTIONS / FACTORY EVALUATIONS",
			desc: "Our quality assurance team can do inspection on our customer's behalf to confirm the quality or to have the correct status of running orders. If customers require a social Audit to do by VIRTUOUS FASHION on any factory, our audit team can also do an evaluation and send report.",
			images: [
				"/images/history/history-5.webp",
				"/images/history/history-6.webp",
			],
			year: "Third Step",
		},
		{
			title: "ORDER EXECUTION",
			desc: "Orders are closely monitored from the sampling stage till shipping. We keep the customers fully informed on every stages of the production process and believe in maintaining pro-active approach to prevent unpredictable problems that could cause delay in on-time delivery.",
			images: [
				"/images/history/history-7.webp",
				"/images/history/history-8.webp",
			],
			year: "Fourth Step",
		},
		{
			title: "CONSUMPTIONS AND COSTING",
			desc: "To negotiate better prices with customer's we can provide the consumptions of the fabric and other cost breakdowns if necessary.",
			images: [
				"/images/history/history-1.webp",
				"/images/history/history-2.webp",
			],
			year: "Fifth Step",
		},
		{
			title: "PAPER PATTERNS",
			desc: "Our experienced pattern makers can generate, develop or grade patterns. Our customers can have copies for the dale styles, so that they can send the same to all their different suppliers to achieve same fit and cuts.",
			images: [
				"/images/history/history-3.webp",
				"/images/history/history-4.webp",
			],
			year: "Sixth Step",
		},
		{
			title: "REPORTING",
			desc: "As the part of all multistage inspections, the execution of purchase order is closely monitored and send status/reports by email every week to the clients in order to view the production processes.",
			images: [
				"/images/history/history-5.webp",
				"/images/history/history-6.webp",
			],
			year: "Seventh Step",
		},
		{
			title: "LABORATORY TESTS",
			desc: "We test our products according to buyers' specifications. Usually we use our in house tests or as if customer nominate third parties such as BV, ITS, SGS etc.",
			images: [
				"/images/history/history-7.webp",
				"/images/history/history-8.webp",
			],
			year: "Eighth Step",
		},
		{
			title: "DOCUMENTATION AND SHIPPING CO-ORDINATION",
			desc: "We collect and check all the documents related order processing, shipping, audit relatives and other as per customer's requirements and instructions. Also send the documents to the customers well in advance for corrections if necessary.",
			images: [
				"/images/history/history-1.webp",
				"/images/history/history-2.webp",
			],
			year: "Ninth Step",
		},
	];

	return (
		<section className="tj-history-area section-bottom-gap">
			<div className="container">
				<div className="row">
					<div className="col-12">
						<div className="timeline">
							{history?.length
								? history?.map(({ title, desc, images, year }, idx) => (
										<div
											key={idx}
											className="timeline-inner wow fadeInUp"
											data-wow-delay={`0.${idx + 1 + idx}s`}
										>
											<div className="date">{year}</div>
											<div className="content">
												<div className="top">
													<span>{String(idx + 1).padStart(2, "0")}.</span>
													<h4 className="title">{title}</h4>
													<p>{desc}</p>
												</div>
											</div>
										</div>
								  ))
								: ""}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default History1;
