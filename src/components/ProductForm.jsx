import React, { useState } from "react";
import { createProduct, updateProduct } from "./api";
import { useLocation } from "react-router-dom";

const ProductForm = ({ onSuccess }) => {
	const location = useLocation();
	const productId = location.state?.productId;
	const [product, setProduct] = useState({
		id: productId || "",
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
	});

	const [isUpdateMode, setIsUpdateMode] = useState(!!productId); // Toggle between Add/Update mode

	console.log("ProductId : ", productId);

	// Fetch product data if in Update mode

	const handleChange = (e) => {
		const { name, value } = e.target;
		setProduct((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleDetailsChange = (e) => {
		const { name, value } = e.target;
		setProduct((prev) => ({
			...prev,
			details: {
				...prev.details,
				[name]: value,
			},
		}));
	};

	const handleTagsChange = (e) => {
		const { value } = e.target;
		setProduct((prev) => ({
			...prev,
			details: {
				...prev.details,
				tags: value.split(","), // Convert comma-separated string to array
			},
		}));
	};

	const handleSizeChange = (e) => {
		const { value } = e.target;
		setProduct((prev) => ({
			...prev,
			details: {
				...prev.details,
				size: value.split(","), // Convert comma-separated string to array
			},
		}));
	};

	const handleColorChange = (index, field, value) => {
		const updatedColors = [...product.details.color];
		updatedColors[index][field] = value;
		setProduct((prev) => ({
			...prev,
			details: {
				...prev.details,
				color: updatedColors,
			},
		}));
	};

	const handleFileChange = (index, file) => {
		const updatedColors = [...product.details.color];
		updatedColors[index].image = file;
		setProduct((prev) => ({
			...prev,
			details: {
				...prev.details,
				color: updatedColors,
			},
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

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

		// Append color images
		product.details.color.forEach((color, index) => {
			formData.append(`colors[${index}][name]`, color.name);
			if (color.image instanceof File) {
				formData.append(`colors[${index}][image]`, color.image);
			}
		});

		try {
			if (isUpdateMode) {
				await updateProduct(productId, formData);
			} else {
				await createProduct(formData);
			}
			onSuccess(); // Call onSuccess callback if the operation is successful
		} catch (error) {
			console.error("Error submitting form:", error);

			// Check if the error is due to the ID already existing
			if (error.response && error.response.status === 400) {
				alert(error.response.data.message); // Show alert with the error message
			} else {
				alert("An error occurred. Please try again."); // Generic error message
			}
		}
	};
	return (
		<form onSubmit={handleSubmit}>
			<h2>{isUpdateMode ? "Update Product" : "Add Product"}</h2>
			<div>
				<label>ID:</label>
				<input
					type="number"
					name="id"
					value={product.id}
					onChange={handleChange}
					required={!isUpdateMode}
				/>
			</div>
			<div>
				<label>Type:</label>
				<input
					type="text"
					name="type"
					value={product.type}
					onChange={handleChange}
					required={!isUpdateMode}
				/>
			</div>
			<div>
				<label>Name:</label>
				<input
					type="text"
					name="name"
					value={product.name}
					onChange={handleChange}
					required={!isUpdateMode}
				/>
			</div>
			<div>
				<label>Price:</label>
				<input
					type="number"
					name="original_price"
					value={product.original_price}
					onChange={handleChange}
					required={!isUpdateMode}
				/>
			</div>
			<div>
				<label>Discount:</label>
				<input
					type="text"
					name="discount"
					value={product.discount}
					onChange={handleChange}
					required={!isUpdateMode}
				/>
			</div>
			<div>
				<label>Customer Reviews:</label>
				<input
					type="number"
					name="customer_reviews"
					value={product.customer_reviews}
					onChange={handleChange}
					required={!isUpdateMode}
				/>
			</div>
			<div>
				<label>Description:</label>
				<textarea
					name="description"
					value={product.description}
					onChange={handleChange}
					required={!isUpdateMode}
				/>
			</div>
			<div>
				<label>SKU:</label>
				<input
					type="text"
					name="sku"
					value={product.details.sku}
					onChange={handleDetailsChange}
					required={!isUpdateMode}
				/>
			</div>
			<div>
				<label>Category:</label>
				<input
					type="text"
					name="category"
					value={product.details.category}
					onChange={handleDetailsChange}
					required={!isUpdateMode}
				/>
			</div>
			<div>
				<label>Tags (comma-separated):</label>
				<input
					type="text"
					name="tags"
					value={product.details.tags.join(",")} // Convert array to comma-separated string
					onChange={handleTagsChange}
					required={!isUpdateMode}
				/>
			</div>
			<div>
				<label>Sizes (comma-separated):</label>
				<input
					type="text"
					name="size"
					value={product.details.size.join(",")} // Convert array to comma-separated string
					onChange={handleSizeChange}
					required={!isUpdateMode}
				/>
			</div>
			<div>
				<label>Colors:</label>
				{product.details.color.map((color, index) => (
					<div key={index}>
						<input
							type="text"
							value={color.name}
							onChange={(e) => handleColorChange(index, "name", e.target.value)}
							placeholder="Color Name"
							required
						/>
						<input
							type="file"
							onChange={(e) => handleFileChange(index, e.target.files[0])}
						/>
					</div>
				))}
				<button
					type="button"
					onClick={() =>
						setProduct((prev) => ({
							...prev,
							details: {
								...prev.details,
								color: [...prev.details.color, { name: "", image: null }],
							},
						}))
					}>
					Add Color
				</button>
			</div>
			<button type="submit">{isUpdateMode ? "Update" : "Add"}</button>
			<button type="button" onClick={() => setIsUpdateMode(!isUpdateMode)}>
				{isUpdateMode ? "Switch to Add Mode" : "Switch to Update Mode"}
			</button>
		</form>
	);
};

export default ProductForm;
