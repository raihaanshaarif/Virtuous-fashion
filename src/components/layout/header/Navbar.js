import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import useActiveLink from "@/hooks/useActiveLink";
import getNavItems from "@/libs/getNavItems";
import Image from "next/image";
import Link from "next/link";

const Navbar = ({ headerType, isStickyHeader }) => {
	const makeActiveLink = useActiveLink();
	const navItems = getNavItems();
	const homeNav = makeActiveLink(navItems[0]);
	const pagesNav = makeActiveLink(navItems[1]);
	const serviceNav = makeActiveLink(navItems[2]);
	const productNav = makeActiveLink(navItems[3]);
	const contactNav = makeActiveLink(navItems[6]);

	return (
		<div className="menu-area d-none d-lg-inline-flex align-items-center">
			<nav id="mobile-menu" className="mainmenu">
				<ul>
					{/* Home */}
					<li className={homeNav?.isActive ? "current-menu-ancestor" : ""}>
						<Link href={homeNav?.path ? homeNav?.path : "#"}>
							{homeNav?.name ? homeNav?.name : "Home"}
						</Link>
						
					</li>
					{/* About */}
					<li className={pagesNav?.isActive ? "current-menu-ancestor" : ""}>
						<Link href={pagesNav?.path ? pagesNav?.path : "/about"}>
							{pagesNav?.name ? pagesNav?.name : "About"}
						</Link>
						
					</li>
					
					{/* <li
						className={`has-dropdown ${
							pagesNav?.isActive ? "current-menu-ancestor" : ""
						}`}
					>
						<Link href={pagesNav?.path}>{pagesNav?.name}</Link>
						<ul className="sub-menu header__mega-menu mega-menu mega-menu-pages">
							<li>
								<div className="mega-menu-wrapper">
									{pagesNav?.submenu?.length
										? pagesNav?.submenu?.map((pageItem, idx) => (
												<div key={idx} className="mega-menu-pages-single">
													<div className="mega-menu-pages-single-inner">
														<h6 className="mega-menu-title">
															{pageItem?.name}
														</h6>
														<div className="mega-menu-list">
															{pageItem?.items?.length
																? pageItem?.items?.map((item, idx2) => (
																		<Link
																			key={100 + idx2}
																			href={item?.path ? item?.path : "/"}
																			className={item?.isActive ? "active" : ""}
																		>
																			{item?.name}
																			{item?.badge ? (
																				<span
																					className={`mega-menu-badge tj-zoom-in-out-anim ${
																						item?.badge === "HOT"
																							? "mega-menu-badge-hot"
																							: ""
																					}`}
																				>
																					{item?.badge}
																				</span>
																			) : (
																				""
																			)}
																		</Link>
																  ))
																: ""}
														</div>
													</div>
												</div>
										  ))
										: ""}

									<div className="col-12 col-lg-3 mega-menu-pages-single">
										<div className="mega-menu-pages-single-inner">
											<div className="feature-box">
												<div className="feature-content">
													<h2 className="title">Modern</h2>
													<span>Home Makeover</span>
													<Link
														className="read-more feature-contact"
														href="tel:8321890640"
													>
														<i className="tji-phone-3"></i>
														<span>+8 (321) 890-640</span>
													</Link>
												</div>
												<div className="feature-images">
													<img src="/images/service/service-ad.webp" alt="" />
												</div>
											</div>
										</div>
									</div>
								</div>
							</li>
						</ul>
					</li> */}
					{/* Services */}
					<li className={serviceNav?.isActive ? "current-menu-ancestor" : ""}>
						<Link href={serviceNav?.path ? serviceNav?.path : "/services"}>
							{serviceNav?.name ? serviceNav?.name : "Services"}
						</Link>
						
					</li>
					
					{/* New  Products */}
					<li
						className={`has-dropdown ${
							productNav?.isActive ? "current-menu-ancestor" : ""
						}`}
					>
						<Link href={productNav?.path}>{productNav?.name}</Link>
						<ul className="sub-menu header__mega-menu mega-menu mega-menu-pages">
							<li>
								<div className="mega-menu-wrapper">
									{productNav?.submenu?.length
										? productNav?.submenu?.map((productItem, idx) => (
												<div key={idx} className="mega-menu-pages-single">
													<div className="mega-menu-pages-single-inner">
														<h6 className="mega-menu-title">
															{productItem?.name}
														</h6>
														<div className="mega-menu-list">
															{productItem?.items?.length
																? productItem?.items?.map((item, idx2) => (
																		<Link
																			key={100 + idx2}
																			href={item?.path ? item?.path : "/"}
																			className={item?.isActive ? "active" : ""}
																		>
																			{item?.name}
																			{item?.badge ? (
																				<span
																					className={`mega-menu-badge tj-zoom-in-out-anim ${
																						item?.badge === "HOT"
																							? "mega-menu-badge-hot"
																							: ""
																					}`}
																				>
																					{item?.badge}
																				</span>
																			) : (
																				""
																			)}
																		</Link>
																  ))
																: ""}
														</div>
													</div>
												</div>
										  ))
										: ""}

									<div className="col-12 col-lg-3 mega-menu-pages-single">
										<div className="mega-menu-pages-single-inner">
											<div className="feature-box">
												<div className="feature-content">
													<h2 className="title">Modern</h2>
													<span>Home Makeover</span>
													<Link
														className="read-more feature-contact"
														href="tel:8321890640"
													>
														<i className="tji-phone-3"></i>
														<span>+8 (321) 890-640</span>
													</Link>
												</div>
												<div className="feature-images">
													<img src="/images/service/service-ad.webp" alt="" />
												</div>
											</div>
										</div>
									</div>
								</div>
							</li>
						</ul>
					</li>
					{/* Products */}
					{/* <li
						className={`has-dropdown ${
							portfolioNav?.isActive ? "current-menu-ancestor" : ""
						}`}
					>
						<Link href={portfolioNav?.path ? portfolioNav?.path : "#"}>
							{portfolioNav?.name}
						</Link>
						<ul className="sub-menu">
							{portfolioNav?.submenu?.length
								? portfolioNav?.submenu?.map((item, idx) => (
										<li
											key={idx}
											className={item?.isActive ? "current-menu-item" : ""}
										>
											<Link href={item?.path ? item?.path : "/portfolios"}>
												{item?.name ? item?.name : "Portfolio"}
											</Link>
										</li>
								  ))
								: ""}
						</ul>
					</li> */}
					{/* Blog */}
					{/* <li
						className={`has-dropdown ${
							blogNav?.isActive ? "current-menu-ancestor" : ""
						}`}
					>
						<Link href={blogNav?.path ? blogNav?.path : "#"}>
							{blogNav?.name}
						</Link>
						<ul className="sub-menu">
							{blogNav?.submenu?.length
								? blogNav?.submenu?.map((item, idx) => (
										<li
											key={idx}
											className={item?.isActive ? "current-menu-item" : ""}
										>
											<Link href={item?.path ? item?.path : "/portfolios"}>
												{item?.name ? item?.name : "Portfolio"}
											</Link>
										</li>
								  ))
								: ""}
						</ul>
					</li> */}
					<li className={contactNav?.isActive ? "current-menu-ancestor" : ""}>
						<Link href={contactNav?.path ? contactNav?.path : "#"}>
							{contactNav?.name ? contactNav?.name : "Contact"}
						</Link>
					</li>
				</ul>
			</nav>
		</div>
	);
};

export default Navbar;
