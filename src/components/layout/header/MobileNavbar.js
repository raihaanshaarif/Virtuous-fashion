import Link from "next/link";
import getNavItems from "@/libs/getNavItems";
import MobileMenuItem from "./MobileMenuItem";

const MobileNavbar = () => {
	const navItems = getNavItems();
	const homeNav = navItems[0];
	const pagesNav = navItems[1];
	const serviceNav = navItems[2];
	const productNav = navItems[3];
	const contactNav = navItems[6];

	return (
		<div className="hamburger_menu">
			<div className="mobile_menu mean-container">
				<div className="mean-bar">
					<Link
						href="#nav"
						className="meanmenu-reveal"
						style={{ right: 0, left: "auto" }}
					>
						<span>
							<span>
								<span></span>
							</span>
						</span>
					</Link>
					<nav className="mean-nav">
						<ul>
							{/* Home */}
							<li>
								<Link href={homeNav?.path ? homeNav?.path : "#"}>
									{homeNav?.name ? homeNav?.name : "Home"}
								</Link>
							</li>
							{/* About */}
							<li>
								<Link href={pagesNav?.path ? pagesNav?.path : "/about"}>
									{pagesNav?.name ? pagesNav?.name : "About"}
								</Link>
							</li>
							{/* Services */}
							<li>
								<Link href={serviceNav?.path ? serviceNav?.path : "/services"}>
									{serviceNav?.name ? serviceNav?.name : "Services"}
								</Link>
							</li>
							{/* Products (with dropdown mega menu) */}
							<MobileMenuItem
								text={productNav?.name}
								url={productNav?.path}
								submenuClass={"header__mega-menu mega-menu mega-menu-pages"}
							>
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
																				className={
																					item?.isActive ? "active" : ""
																				}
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
									</div>
								</li>
							</MobileMenuItem>
							{/* Contact */}
							<li>
								<Link href={contactNav?.path ? contactNav?.path : "#"}>
									{contactNav?.name ? contactNav?.name : "Contact"}
								</Link>
							</li>
						</ul>
					</nav>
				</div>
			</div>
		</div>
	);
};

export default MobileNavbar;
