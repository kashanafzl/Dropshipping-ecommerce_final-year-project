// import { useNavigate } from "react-router-dom";
// import { Icon } from "@iconify/react/dist/iconify.js";
// import toast from "react-hot-toast";

// export default function MainCard({
// 	product,
// 	toggleLike,
// 	addToCart,
// 	likedItems,
// }) {
// 	const navigate = useNavigate();

// 	const handleCardClick = (product) => {
// 		// Navigates to a route like /shop/Puma%20Tracksuit and passes the product via state
// 		navigate(`/shop/${encodeURIComponent(product.id)}`, {
// 			state: { product },
// 		});
// 	};

// 	const handleButtonClick = (e, action) => {
// 		e.stopPropagation();
// 		action();
// 	};

// 	const handleShare = () => {
// 		const shareUrl = `${window.location.origin}/shop/${encodeURIComponent(
// 			product.id
// 		)}`;

// 		if (navigator.share) {
// 			navigator
// 				.share({
// 					title: product.name,
// 					text: "Check out this product!",
// 					url: shareUrl,
// 				})
// 				.then(() => console.log("Successful share"))
// 				.catch((error) => {
// 					console.error("Error sharing:", error);
// 					fallbackCopyTextToClipboard(shareUrl);
// 				});
// 		} else {
// 			navigator.clipboard
// 				.writeText(shareUrl)
// 				.then(() => toast.success("Link copied to clipboard!"))
// 				.catch((err) => {
// 					console.error("Failed to copy link: ", err);
// 					fallbackCopyTextToClipboard(shareUrl);
// 				});
// 		}
// 	};

// 	const fallbackCopyTextToClipboard = (text) => {
// 		const textArea = document.createElement("textarea");
// 		textArea.value = text;
// 		textArea.style.position = "fixed";
// 		document.body.appendChild(textArea);
// 		textArea.select();

// 		try {
// 			document.execCommand("copy");
// 			toast.success("Link copied to clipboard!");
// 		} catch (err) {
// 			toast.error("Unable to copy the link.");
// 		}
// 		document.body.removeChild(textArea);
// 	};

// 	// Check if this product is liked
// 	const isLiked = likedItems.some((item) => item.id === product.id);

// 	return (
// 		<div className="product-card" onClick={() => handleCardClick(product)}>
// 			<div className="card-overlay">
// 				<button
// 					style={{ cursor: "pointer" }}
// 					onClick={(e) => handleButtonClick(e, () => addToCart(product))}>
// 					Add to cart
// 				</button>
// 				<div className="card-overlay-links">
// 					<div className="overlay-link">
// 						<button
// 							className="link-card"
// 							style={{ cursor: "pointer" }}
// 							onClick={(e) => handleButtonClick(e, handleShare)}>
// 							<Icon icon="basil:share-outline" width="16" height="16" />
// 							<p>Share</p>
// 						</button>
// 						<button
// 							className="link-card"
// 							onClick={(e) => handleButtonClick(e, () => toggleLike(product))}>
// 							<Icon
// 								icon={isLiked ? "majesticons:heart" : "majesticons:heart-line"}
// 								width="24"
// 								height="24"
// 							/>
// 							<p>{isLiked ? "Liked" : "Like"}</p>
// 						</button>
// 					</div>
// 				</div>
// 			</div>
// 			<img
// 				src={`http://localhost:5000/${product.details.color[0].image}`}
// 				alt={product.name}
// 			/>
// 			<div className="product-content">
// 				<h2>{product.name}</h2>
// 				<p>{product.details.category}</p>
// 				<div className="price-detail">
// 					<h4>Rs {product.original_price}</h4>
// 					<p>{product.discount} OFF</p>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }

// import { useNavigate } from "react-router-dom";
// import { Icon } from "@iconify/react";
// import toast from "react-hot-toast";
// import "./card.css"; // 👈 Import the CSS for styling

// export default function MainCard({
// 	product,
// 	toggleLike,
// 	addToCart,
// 	likedItems,
// }) {
// 	const navigate = useNavigate();

// 	const handleCardClick = () => {
// 		navigate(`/shop/${encodeURIComponent(product.id)}`, {
// 			state: { product },
// 		});
// 	};

// 	const handleButtonClick = (e, action) => {
// 		e.stopPropagation();
// 		action();
// 	};

// 	const handleShare = () => {
// 		const shareUrl = `${window.location.origin}/shop/${encodeURIComponent(
// 			product.id
// 		)}`;
// 		if (navigator.share) {
// 			navigator
// 				.share({
// 					title: product.name,
// 					text: "Check out this product!",
// 					url: shareUrl,
// 				})
// 				.catch(() => fallbackCopyTextToClipboard(shareUrl));
// 		} else {
// 			navigator.clipboard
// 				.writeText(shareUrl)
// 				.then(() => toast.success("Link copied to clipboard!"))
// 				.catch(() => fallbackCopyTextToClipboard(shareUrl));
// 		}
// 	};

// 	const fallbackCopyTextToClipboard = (text) => {
// 		const textArea = document.createElement("textarea");
// 		textArea.value = text;
// 		textArea.style.position = "fixed";
// 		document.body.appendChild(textArea);
// 		textArea.select();
// 		try {
// 			document.execCommand("copy");
// 			toast.success("Link copied to clipboard!");
// 		} catch {
// 			toast.error("Unable to copy the link.");
// 		}
// 		document.body.removeChild(textArea);
// 	};

// 	const isLiked = likedItems.some((item) => item.id === product.id);

// 	return (
// 		<div
// 			className="card product-card h-100 position-relative"
// 			onClick={handleCardClick}
// 			style={{ cursor: "pointer" }}>
// 			<div className="card-overlay" onClick={(e) => e.stopPropagation()}>
// 				<button
// 					className="btn btn-sm btn-light mb-2"
// 					onClick={(e) => handleButtonClick(e, () => addToCart(product))}>
// 					Add to Cart
// 				</button>
// 				<div className="d-flex gap-2">
// 					<button
// 						className="btn btn-sm btn-outline-light d-flex align-items-center gap-1"
// 						onClick={(e) => handleButtonClick(e, handleShare)}>
// 						<Icon icon="basil:share-outline" width="16" height="16" />
// 						<span>Share</span>
// 					</button>
// 					<button
// 						className="btn btn-sm btn-outline-light d-flex align-items-center gap-1"
// 						onClick={(e) => handleButtonClick(e, () => toggleLike(product))}>
// 						<Icon
// 							icon={isLiked ? "majesticons:heart" : "majesticons:heart-line"}
// 							width="20"
// 							height="20"
// 						/>
// 						<span>{isLiked ? "Liked" : "Like"}</span>
// 					</button>
// 				</div>
// 			</div>

// 			<div className="product-img-wrapper">
// 				<img
// 					src={`http://localhost:5000/${product.details.color[0].image}`}
// 					className="card-img-top"
// 					alt={product.name}
// 				/>
// 			</div>

// 			<div className="card-body">
// 				<h5 className="card-title">{product.name}</h5>
// 				<p className="card-text">{product.description}</p>

// 				<p className="card-text text-muted mb-1">{product.details.category}</p>
// 				<div className="d-flex justify-content-between align-items-center">
// 					<h6 className="mb-0 text-success">Rs {product.original_price}</h6>
// 					<small className="text-danger">{product.discount} OFF</small>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }

import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import toast from "react-hot-toast";
import "./card.css"; // 👈 Import the CSS for styling

export default function MainCard({
	product,
	toggleLike,
	addToCart,
	likedItems,
}) {
	const navigate = useNavigate();

	const handleCardClick = () => {
		navigate(`/shop/${encodeURIComponent(product.id)}`, {
			state: { product },
		});
	};

	const handleButtonClick = (e, action) => {
		e.stopPropagation();
		action();
	};

	const handleShare = () => {
		const shareUrl = `${window.location.origin}/shop/${encodeURIComponent(
			product.id
		)}`;
		if (navigator.share) {
			navigator
				.share({
					title: product.name,
					text: "Check out this product!",
					url: shareUrl,
				})
				.catch(() => fallbackCopyTextToClipboard(shareUrl));
		} else {
			navigator.clipboard
				.writeText(shareUrl)
				.then(() => toast.success("Link copied to clipboard!"))
				.catch(() => fallbackCopyTextToClipboard(shareUrl));
		}
	};

	const fallbackCopyTextToClipboard = (text) => {
		const textArea = document.createElement("textarea");
		textArea.value = text;
		textArea.style.position = "fixed";
		document.body.appendChild(textArea);
		textArea.select();
		try {
			document.execCommand("copy");
			toast.success("Link copied to clipboard!");
		} catch {
			toast.error("Unable to copy the link.");
		}
		document.body.removeChild(textArea);
	};

	const isLiked = likedItems.some((item) => item.id === product.id);

	return (
		<div
			className="card product-card h-100 position-relative"
			onClick={handleCardClick} // Make sure this is on the outer card
			style={{ cursor: "pointer" }}>
			<div className="card-overlay">
				<button
					className="btn btn-sm btn-light mb-2"
					onClick={(e) => handleButtonClick(e, () => addToCart(product))}>
					Add to Cart
				</button>
				<div className="d-flex gap-2">
					<button
						className="btn btn-sm btn-outline-light d-flex align-items-center gap-1"
						onClick={(e) => handleButtonClick(e, handleShare)}>
						<Icon icon="basil:share-outline" width="16" height="16" />
						<span>Share</span>
					</button>
					<button
						className="btn btn-sm btn-outline-light d-flex align-items-center gap-1"
						onClick={(e) => handleButtonClick(e, () => toggleLike(product))}>
						<Icon
							icon={isLiked ? "majesticons:heart" : "majesticons:heart-line"}
							width="20"
							height="20"
						/>
						<span>{isLiked ? "Liked" : "Like"}</span>
					</button>
				</div>
			</div>

			<div className="product-img-wrapper">
				<img
					src={`http://localhost:5000/${product.details.color[0].image}`}
					className="card-img-top"
					alt={product.name}
				/>
			</div>

			<div className="card-body">
				<h5 className="card-title">{product.name}</h5>
				<p className="card-text">{product.description}</p>

				<p className="card-text text-muted mb-1">{product.details.category}</p>
				<div className="d-flex justify-content-between align-items-center">
					<h6 className="mb-0 text-success">Rs {product.original_price}</h6>
					<small className="text-danger">{product.discount} OFF</small>
				</div>
			</div>
		</div>
	);
}
