import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { updateProduct } from "./api"; // Remove getProductById import
import BaseProductForm from "./BaseProductForm";

const UpdateProduct = ({ onSuccess }) => {
	const location = useLocation();
	// Get the full product data directly from location.state
	const productData = location.state?.productData;

	// Initialize state with the passed product data
	const [initialProduct] = useState(
		productData || {
			id: "",
			type: "",
			name: "",
			original_price: 0,
			discount: "",
			customer_reviews: 0,
			description: "",
			details: {
				size: [],
				color: [],
				sku: "",
				category: "",
				tags: [],
			},
		}
	);
	if (!productData) {
		return <h1>Loading...</h1>;
	}
	const handleSubmit = async (product) => {
		const formData = new FormData();
		formData.append("id", product.id);
		formData.append("type", product.type);
		formData.append("name", product.name);
		formData.append("original_price", product.original_price);
		formData.append("discount", product.discount);
		formData.append("customer_reviews", product.customer_reviews);
		formData.append("description", product.description);

		formData.append(
			"details",
			JSON.stringify({
				size: product.details.size,
				sku: product.details.sku,
				category: product.details.category,
				tags: product.details.tags,
				color: product.details.color.map((color) => ({ name: color.name })),
			})
		);

		product.details.color.forEach((color, index) => {
			formData.append(`colors[${index}][name]`, color.name);
			if (color.image instanceof File) {
				formData.append(`colors[${index}][image]`, color.image);
			}
		});
		try {
			await updateProduct(product.id, formData); // Use product.id instead of productId
			onSuccess();
		} catch (error) {
			console.error("Error updating product:", error);
			alert(error.response?.data?.message || "An error occurred.");
		}
	};
	return (
		<BaseProductForm
			initialProduct={initialProduct}
			onSubmit={handleSubmit}
			isUpdateMode={true}
		/>
	);
};

export default UpdateProduct;
