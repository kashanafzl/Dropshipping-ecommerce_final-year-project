import React, { useState } from "react";

import "./related.css";
// adjust the import path as needed
import MainCard from "../../MainCard/MainCard";

export default function RelatedProduct({
	currentProduct,
	toggleLike,
	addToCart,
	likedItems,
	like,
	products,
}) {
	const [visibleCount, setVisibleCount] = useState(4);

	// Define the toggleLike function

	if (!products) {
		return <div>loading</div>;
	}
	// Filter related products based on category. Exclude the current product.
	const relatedProducts = products?.filter(
		(item) =>
			item.details.category === currentProduct.details.category &&
			item.id !== currentProduct.id
	);

	// Slice the array to only show the desired number of products.
	const visibleProducts = relatedProducts?.slice(0, visibleCount);

	return (
		<>
			{visibleProducts.length > 0 && (
				<div className="related-products">
					<h2>Related Products</h2>
					<div className="related-products-container">
						{visibleProducts.map((product) => (
							<MainCard
								key={product.id}
								product={product}
								toggleLike={toggleLike}
								addToCart={addToCart}
								likedItems={likedItems}
								like={like}
							/>
						))}
					</div>
					{visibleCount < relatedProducts.length && (
						<div className=" mybsdf">
							<button
								className="show-more  mxa"
								onClick={() => setVisibleCount(visibleCount + 4)}>
								Show More
							</button>
						</div>
					)}
				</div>
			)}
		</>
	);
}
