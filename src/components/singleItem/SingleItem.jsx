import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { Link, useParams } from "react-router-dom";
import { Icon } from "@iconify/react/dist/iconify.js";
import RelatedProduct from "./RelateProduct/RelatedProduct";
import "./singleitem.css";

export default function SingleItem({
	cart,
	addToCart,
	setCart,
	likedItems,
	toggleLike,
	selectedSize,
	setSelectedSize,
	quantity,
	setQuantity,
	like,
	deleteFromCart,
	products,
}) {
	const { id } = useParams();
	const product = products.find((item) => item.id === Number(id));

	useEffect(() => {
		window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
	}, [product]);

	// Handle case where product is not found
	if (!product) {
		return (
			<div>
				<Navbar
					cart={cart}
					likedItems={likedItems}
					deleteFromCart={deleteFromCart}
				/>
				<div className="link-div-1">
					<p className="mb-0">
						<Link to="/">Home</Link>
					</p>
					<Icon
						icon="material-symbols:arrow-forward-ios-rounded"
						color="white"
					/>
					<p className="mb-0">
						<Link to="/shop">Shop</Link>
					</p>
					<Icon
						icon="material-symbols:arrow-forward-ios-rounded"
						color="white"
					/>
					<p>Product Not Found</p>
				</div>
				<div className="main-content-single-item">
					<h2>Product Not Found</h2>
				</div>
				<Footer />
			</div>
		);
	}

	return (
		<div>
			<Navbar cart={cart} likedItems={likedItems} />
			<div className="link-div-1">
				<p className="mb-0">
					<Link to="/">Home</Link>
				</p>
				<Icon icon="material-symbols:arrow-forward-ios-rounded" color="white" />
				<p className="mb-0">
					<Link to="/shop">Shop</Link>
				</p>
				<Icon icon="material-symbols:arrow-forward-ios-rounded" color="white" />
				<p className="mb-0">{product.name}</p>
			</div>

			<div className="main-content-single-item">
				<ImageGallery product={product} />

				<div className="product-details">
					<h2>{product.name}</h2>
					<p>Rs. 250,000.00</p>
					<div className="rating-div">
						<div className="icons-div">
							<Icon icon="iconoir:star-solid" width="24" height="24" />
							<Icon icon="iconoir:star-solid" width="24" height="24" />
							<Icon icon="iconoir:star-solid" width="24" height="24" />
							<Icon icon="iconoir:star-solid" width="24" height="24" />
							<Icon icon="fluent:star-half-16-filled" width="24" height="24" />
						</div>
						<div className="lins-dives"></div>
						<p className="review">{product.customer_reviews} Customer Review</p>
					</div>
					<h5 className="description">{product.description}</h5>
					<h4>Size</h4>
					<div className="Size">
						<div>
							{["L", "XL", "XS"].map((size) => (
								<button
									key={size}
									onClick={() => setSelectedSize(size)}
									style={{
										backgroundColor:
											selectedSize === size ? "#C0AE44" : "#F9F1E7", // Active = Red
										color: selectedSize === size ? "white" : "",
										border: "none",
										width: "40px",
										height: "40px",
										marginRight: "10px",
										cursor: "pointer",
									}}>
									{size}
								</button>
							))}
						</div>
					</div>
					<h4>Color</h4>
					<div className="colordiv">
						{product?.details?.color?.map((color, index) => (
							<div
								key={index}
								className="colorcircle"
								style={{ backgroundColor: color.name }}></div>
						))}
					</div>

					<div className="add-to-cart">
						<div className="quantity-div">
							<button
								style={{ cursor: "pointer" }}
								onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}>
								-
							</button>
							<p className="m-0">{quantity}</p>
							<button
								style={{ cursor: "pointer" }}
								onClick={() => setQuantity((q) => q + 1)}>
								+
							</button>
						</div>
						<button
							onClick={() => addToCart(product)}
							style={{ cursor: "pointer" }}>
							Add to cart
						</button>
					</div>
					<div className="vertical-line"></div>

					<div className="detiail-items sku">
						<h4>SKU</h4>
						<span className="">: {product.details.sku}</span>
					</div>
					<div className="detiail-items">
						<h4>Category</h4>
						<span className="">: {product.details.category}</span>
					</div>
					<div className="detiail-items">
						<h4>Tags</h4>
						<div className="detial-tage">
							:{" "}
							{(product.details.tags || []).map((item, index) => (
								<div className="" key={index}>
									{item} ,
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
			<RelatedProduct
				currentProduct={product}
				addToCart={addToCart}
				cart={cart}
				setCart={setCart}
				toggleLike={toggleLike}
				likedItems={likedItems}
				like={like}
				products={products}
			/>
			<Footer />
		</div>
	);
}

function ImageGallery({ product }) {
	const thumbnailImages = useMemo(() => {
		return (
			product.details?.color?.map(
				(item) => `http://localhost:5000/${item.image}`
			) || []
		);
	}, [product]);

	const [selectedImage, setSelectedImage] = useState(thumbnailImages[0] || "");

	useEffect(() => {
		setSelectedImage(thumbnailImages[0] || "");
	}, [product, thumbnailImages]);

	const handleClick = (index) => {
		setSelectedImage(thumbnailImages[index]);
	};

	return (
		<div className="images-side">
			<div className="main-image">
				{thumbnailImages.map((imgSrc, index) => (
					<img
						key={index}
						src={imgSrc}
						alt={`Thumbnail ${index + 1}`}
						style={{ cursor: "pointer" }}
						onClick={() => handleClick(index)}
					/>
				))}
			</div>
			<div className="singleImage">
				{selectedImage ? (
					<img src={selectedImage} alt={product.name} />
				) : (
					<p>No image available</p>
				)}
			</div>
		</div>
	);
}
