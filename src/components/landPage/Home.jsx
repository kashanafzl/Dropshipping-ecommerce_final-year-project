import React, { useEffect, useRef } from "react";
import Navbar from "../Navbar/Navbar";
import shirt from "../../image/shirt.png";
import Pantshirt from "../../image/image 101.png";
import innerpeace from "../../image/Rectangle 24.png";
import image1 from "../../image/Rectangle 36.png";
import image2 from "../../image/Rectangle 37.png";
import image3 from "../../image/Rectangle 38.png";
import image4 from "../../image/Rectangle 39.png";
import image5 from "../../image/Rectangle 40.png";
import Heearmain from "../../image/66b4d1db1c531ac79cce20e5_Image_wrapper.avif";
import { useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import Footer from "../Footer/Footer";
import MainCard from "../MainCard/MainCard";
import { Link, useNavigate } from "react-router-dom";
import "./home.css";
export default function Home({
	cart,
	likedItems,
	toggleLike,
	addToCart,
	deleteFromCart,
	products,
}) {
	const navigate = useNavigate();
	useEffect(() => {
		const queryParams = new URLSearchParams(window.location.search);
		const token = queryParams.get("token");

		if (token) {
			console.log("Token from URL:", token);
			// You can save it to localStorage or context
			localStorage.setItem("authToken", token);
			navigate("/");
		}
	}, []);
	return (
		<div>
			<Navbar
				cart={cart}
				likedItems={likedItems}
				addToCart={addToCart}
				deleteFromCart={deleteFromCart}
				products={products}
			/>
			<section className="hero-main">
				<div className="hero-content">
					<h5>New Arrival</h5>
					<h2>Discover Our New Collection</h2>
					<p>
						Step into the season with our latest arrivals — where style meets
						sophistication. Carefully curated to keep you ahead of the trends,
						this new collection blends comfort, quality, and statement fashion.
						Whether you're dressing up for an event or keeping it casual, our
						new pieces are designed to elevate your wardrobe.
					</p>
					<div className="BUY-Now">
						<button>
							<Link to={"/shop"}>BUY Now</Link>
						</button>
					</div>
				</div>
				<div className="hero-image">
					<img src={Heearmain} alt="" />
				</div>
			</section>
			<section className="brower">
				<div className="brower-content">
					<h2>Browse The Range</h2>
					<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
				</div>
				<div className="filter-content">
					<div className="filtertype">
						<img src={shirt} alt="" />
						<h2>Shirts</h2>
					</div>
					<div className="filtertype">
						<img src={Pantshirt} alt="" />
						<h2>Pant shirt</h2>
					</div>
				</div>
			</section>
			<section className="Product">
				<div className="Product-h2">
					<h2>Our Products</h2>
				</div>
				<div className="product-grid">
					{/* loop ont */}
					{products?.slice(0, 6).map((product) => (
						<MainCard
							key={product.id}
							product={product}
							toggleLike={toggleLike}
							addToCart={addToCart}
							likedItems={likedItems}
						/>
					))}
				</div>
				<div className="Product-h2">
					<button>
						<Link to="/shop">Show More</Link>
					</button>
				</div>
			</section>
			<Inspiration />

			{/* here make new sections  */}
			<section className="brand">
				<div className="brand-text">
					<h2>Follow Us On Instagram</h2>
					<p>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque
						duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices
						sollicitudin{" "}
					</p>
				</div>
				<div className="brand-content">
					<img className="image1" src={image1} alt="" />
					<img className="image2" src={image2} alt="" />
					<img className="image3" src={image3} alt="" />
					<img className="image4" src={image4} alt="" />
					<img className="image5" src={image5} alt="" />
				</div>
			</section>
			<Footer />
		</div>
	);
}

// Make sure to import your image
function Inspiration() {
	return (
		<section className="Inspiration">
			<div className="Inspiration-child Inspiration-child1">
				<h2>50+ Beautiful rooms inspiration</h2>
				<p>
					Our designer already made a lot of beautiful prototype of rooms that
					inspire you
				</p>
				<button className="explore">
					{" "}
					<Link to={"/shop"}>Explore More</Link>{" "}
				</button>
			</div>
			<div className="Inspiration-child Inspiration-child2">
				<div className="innerPeace">
					<div className="inner-peace">
						<div className="inner-peace-content">
							<p>01 </p>

							<p className="">
								<p className="line-div"></p>
							</p>

							<p> Shirt</p>
						</div>
						<h2>Inner Peace</h2>
					</div>
				</div>
				<img src={innerpeace} alt="Room Inspiration" />
			</div>
			<div className="Inspiration-child parent-divssroll">
				<Silder />
			</div>
		</section>
	);
}

function Silder() {
	const sliderRef = useRef(null);
	const [count, setCount] = useState(0); // Reference for the div that will scroll

	// Function to scroll left
	function handleScrollLeft() {
		if (sliderRef.current && sliderRef.current.scrollLeft > 0) {
			const targetScrollLeft = sliderRef.current.scrollLeft - 600;
			sliderRef.current.scrollTo({
				left: targetScrollLeft,
				behavior: "smooth",
			});
			// Increase count only if scrolling is possible
			setCount((prevCount) => (prevCount > 0 ? prevCount - 1 : 0));
			//
		}
	}

	function handleScrollRight() {
		if (
			sliderRef.current &&
			sliderRef.current.scrollLeft <
				sliderRef.current.scrollWidth - sliderRef.current.clientWidth
		) {
			const targetScrollLeft = sliderRef.current.scrollLeft + 420;
			sliderRef.current.scrollTo({
				left: targetScrollLeft,
				behavior: "smooth",
			});
			// Decrease count only if it’s greater than zero (to avoid negatives)
			setCount((prevCount) => prevCount + 1);
		}
	}

	return (
		<div className="sidldsfdsf">
			<div className="silder" ref={sliderRef}>
				<div className="sildebtnmain">
					<div
						className="silddiv"
						style={{
							justifyContent: count === 0 ? "flex-end" : "space-between",
						}}>
						{count > 0 && (
							<button className="sildbtn" onClick={handleScrollLeft}>
								<Icon
									icon="iconamoon:arrow-left-2"
									width="32"
									height="32"
									color="#b88e2f"
								/>
							</button>
						)}
						{count < 2 && (
							<button className="sildbtn" onClick={handleScrollRight}>
								<Icon
									icon="iconamoon:arrow-right-2"
									width="32"
									height="32"
									color="#b88e2f"
								/>
							</button>
						)}
					</div>
				</div>

				<div className="silder-child">
					<img src={innerpeace} alt="Room Inspiration" />
				</div>
				<div className="silder-child">
					<img src={innerpeace} alt="Room Inspiration" />
				</div>
				<div className="silder-child">
					<img src={innerpeace} alt="Room Inspiration" />
				</div>
			</div>

			<div className="circle-main">
				<div
					className={`${
						count === 0 ? "parent-circle active-circle  " : "parent-circle"
					}`}>
					<div className="cricles "></div>
				</div>
				<div
					className={`${
						count === 1 ? "parent-circle active-circle  " : "parent-circle"
					}`}>
					<div className="cricles "></div>
				</div>
				<div
					className={`${
						count === 2 ? "parent-circle active-circle  " : "parent-circle"
					}`}>
					<div className="cricles "></div>
				</div>
			</div>
		</div>
	);
}
