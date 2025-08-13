import React from "react";
import { createProduct } from "./api";
import BaseProductForm from "./BaseProductForm";

const CreateProduct = ({ onSuccess }) => {
	const initialProduct = {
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
	};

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
			await createProduct(formData);
			onSuccess();
		} catch (error) {
			console.error("Error creating product:", error);
			alert(error.response?.data?.message || "An error occurred. Please try again.");
		}
	};

	return <BaseProductForm initialProduct={initialProduct} onSubmit={handleSubmit} isUpdateMode={false} />;
};

export default CreateProduct;