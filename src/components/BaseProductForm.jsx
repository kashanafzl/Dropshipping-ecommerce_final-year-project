// import React, { useState } from "react";

// const BaseProductForm = ({ initialProduct, onSubmit, isUpdateMode }) => {
// 	const [product, setProduct] = useState(initialProduct);

// 	const handleChange = (e) => {
// 		const { name, value } = e.target;
// 		setProduct((prev) => ({
// 			...prev,
// 			[name]: value,
// 		}));
// 	};

// 	const handleDetailsChange = (e) => {
// 		const { name, value } = e.target;
// 		setProduct((prev) => ({
// 			...prev,
// 			details: {
// 				...prev.details,
// 				[name]: value,
// 			},
// 		}));
// 	};

// 	const handleTagsChange = (e) => {
// 		const { value } = e.target;
// 		setProduct((prev) => ({
// 			...prev,
// 			details: {
// 				...prev.details,
// 				tags: value.split(","), // Convert comma-separated string to array
// 			},
// 		}));
// 	};

// 	const handleSizeChange = (e) => {
// 		const { value } = e.target;
// 		setProduct((prev) => ({
// 			...prev,
// 			details: {
// 				...prev.details,
// 				size: value.split(","), // Convert comma-separated string to array
// 			},
// 		}));
// 	};

// 	const handleColorChange = (index, field, value) => {
// 		const updatedColors = [...product.details.color];
// 		updatedColors[index][field] = value;
// 		setProduct((prev) => ({
// 			...prev,
// 			details: {
// 				...prev.details,
// 				color: updatedColors,
// 			},
// 		}));
// 	};

// 	const handleFileChange = (index, file) => {
// 		const updatedColors = [...product.details.color];
// 		updatedColors[index].image = file;
// 		setProduct((prev) => ({
// 			...prev,
// 			details: {
// 				...prev.details,
// 				color: updatedColors,
// 			},
// 		}));
// 	};

// 	const handleSubmit = (e) => {
// 		e.preventDefault();
// 		onSubmit(product);
// 	};

// 	return (
// 		<form onSubmit={handleSubmit}>
// 			<h2>{isUpdateMode ? "Update Product" : "Add Product"}</h2>
// 			<div>
// 				<label>ID:</label>
// 				<input
// 					type="number"
// 					name="id"
// 					value={product.id}
// 					onChange={handleChange}
// 					required={!isUpdateMode}
// 				/>
// 			</div>
// 			<div>
// 				<label>Type:</label>
// 				<input
// 					type="text"
// 					name="type"
// 					value={product.type}
// 					onChange={handleChange}
// 					required={!isUpdateMode}
// 				/>
// 			</div>
// 			<div>
// 				<label>Name:</label>
// 				<input
// 					type="text"
// 					name="name"
// 					value={product.name}
// 					onChange={handleChange}
// 					required={!isUpdateMode}
// 				/>
// 			</div>
// 			<div>
// 				<label>Price:</label>
// 				<input
// 					type="number"
// 					name="original_price"
// 					value={product.original_price}
// 					onChange={handleChange}
// 					required={!isUpdateMode}
// 				/>
// 			</div>
// 			<div>
// 				<label>Discount:</label>
// 				<input
// 					type="text"
// 					name="discount"
// 					value={product.discount}
// 					onChange={handleChange}
// 					required={!isUpdateMode}
// 				/>
// 			</div>
// 			<div>
// 				<label>Customer Reviews:</label>
// 				<input
// 					type="number"
// 					name="customer_reviews"
// 					value={product.customer_reviews}
// 					onChange={handleChange}
// 					required={!isUpdateMode}
// 				/>
// 			</div>
// 			<div>
// 				<label>Description:</label>
// 				<textarea
// 					name="description"
// 					value={product.description}
// 					onChange={handleChange}
// 					required={!isUpdateMode}
// 				/>
// 			</div>
// 			<div>
// 				<label>SKU:</label>
// 				<input
// 					type="text"
// 					name="sku"
// 					value={product.details.sku}
// 					onChange={handleDetailsChange}
// 					required={!isUpdateMode}
// 				/>
// 			</div>
// 			<div>
// 				<label>Category:</label>
// 				<input
// 					type="text"
// 					name="category"
// 					value={product.details.category}
// 					onChange={handleDetailsChange}
// 					required={!isUpdateMode}
// 				/>
// 			</div>
// 			<div>
// 				<label>Tags (comma-separated):</label>
// 				<input
// 					type="text"
// 					name="tags"
// 					value={product.details.tags.join(",")} // Convert array to comma-separated string
// 					onChange={handleTagsChange}
// 					required={!isUpdateMode}
// 				/>
// 			</div>
// 			<div>
// 				<label>Sizes (comma-separated):</label>
// 				<input
// 					type="text"
// 					name="size"
// 					value={product.details.size.join(",")} // Convert array to comma-separated string
// 					onChange={handleSizeChange}
// 					required={!isUpdateMode}
// 				/>
// 			</div>
// 			<div>
// 				<label>Colors:</label>
// 				{product.details.color.map((color, index) => (
// 					<div key={index}>
// 						<input
// 							type="text"
// 							value={color.name}
// 							onChange={(e) => handleColorChange(index, "name", e.target.value)}
// 							placeholder="Color Name"
// 							required
// 						/>
// 						<input
// 							type="file"
// 							onChange={(e) => handleFileChange(index, e.target.files[0])}
// 						/>
// 					</div>
// 				))}
// 				<button
// 					type="button"
// 					onClick={() =>
// 						setProduct((prev) => ({
// 							...prev,
// 							details: {
// 								...prev.details,
// 								color: [...prev.details.color, { name: "", image: null }],
// 							},
// 						}))
// 					}>
// 					Add Color
// 				</button>
// 			</div>
// 			<button type="submit">{isUpdateMode ? "Update" : "Add"}</button>
// 		</form>
// 	);
// };

// export default BaseProductForm;

import React, { useState } from "react";
import "./BaseProductForm.css"; // Assuming you have a CSS file for styling
const BaseProductForm = ({ initialProduct, onSubmit, isUpdateMode }) => {
	const [product, setProduct] = useState(initialProduct);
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

	const handleSubmit = (e) => {
		e.preventDefault();
		onSubmit(product);
	};

	// ... (keep all your existing handler functions)

	return (
		<div className="product-form-container">
			<form onSubmit={handleSubmit} className="product-form">
				<h2 className="form-title">
					{isUpdateMode ? "Update Product" : "Add New Product"}
				</h2>

				<div className="form-grid">
					{/* Basic Information Section */}
					<div className="form-section">
						<h3 className="section-title">Basic Information</h3>
						<div className="form-group">
							<label className="form-label">Product ID</label>
							<input
								type="number"
								name="id"
								value={product.id}
								onChange={handleChange}
								className="form-input"
								required={!isUpdateMode}
							/>
						</div>
						<div className="form-group">
							<label className="form-label">Product Type</label>
							<input
								type="text"
								name="type"
								value={product.type}
								onChange={handleChange}
								className="form-input"
								required={!isUpdateMode}
							/>
						</div>
						<div className="form-group">
							<label className="form-label">Product Name</label>
							<input
								type="text"
								name="name"
								value={product.name}
								onChange={handleChange}
								className="form-input"
								required={!isUpdateMode}
							/>
						</div>
						<div className="form-group">
							<label className="form-label">Description</label>
							<textarea
								name="description"
								value={product.description}
								onChange={handleChange}
								className="form-textarea"
								required={!isUpdateMode}
								rows="4"
							/>
						</div>
					</div>

					{/* Pricing Section */}
					<div className="form-section">
						<h3 className="section-title">Pricing</h3>
						<div className="form-group">
							<label className="form-label">Original Price (Rs)</label>
							<input
								type="number"
								name="original_price"
								value={product.original_price}
								onChange={handleChange}
								className="form-input"
								required={!isUpdateMode}
							/>
						</div>
						<div className="form-group">
							<label className="form-label">Discount</label>
							<input
								type="text"
								name="discount"
								value={product.discount}
								onChange={handleChange}
								className="form-input"
								required={!isUpdateMode}
							/>
						</div>
						<div className="form-group">
							<label className="form-label">Customer Reviews</label>
							<input
								type="number"
								name="customer_reviews"
								value={product.customer_reviews}
								onChange={handleChange}
								className="form-input"
								required={!isUpdateMode}
							/>
						</div>
					</div>

					{/* Product Details Section */}
					<div className="form-section">
						<h3 className="section-title">Product Details</h3>
						<div className="form-group">
							<label className="form-label">SKU</label>
							<input
								type="text"
								name="sku"
								value={product.details.sku}
								onChange={handleDetailsChange}
								className="form-input"
								required={!isUpdateMode}
							/>
						</div>
						<div className="form-group">
							<label className="form-label">Category</label>
							<input
								type="text"
								name="category"
								value={product.details.category}
								onChange={handleDetailsChange}
								className="form-input"
								required={!isUpdateMode}
							/>
						</div>
						<div className="form-group">
							<label className="form-label">Tags (comma separated)</label>
							<input
								type="text"
								name="tags"
								value={product.details.tags.join(",")}
								onChange={handleTagsChange}
								className="form-input"
								required={!isUpdateMode}
							/>
						</div>
						<div className="form-group">
							<label className="form-label">Sizes (comma separated)</label>
							<input
								type="text"
								name="size"
								value={product.details.size.join(",")}
								onChange={handleSizeChange}
								className="form-input"
								required={!isUpdateMode}
							/>
						</div>
					</div>

					{/* Colors Section */}
					<div className="form-section">
						<h3 className="section-title">Color Variants</h3>
						{product.details.color.map((color, index) => (
							<div key={index} className="color-variant-group">
								<div className="form-group">
									<label className="form-label">Color Name</label>
									<input
										type="text"
										value={color.name}
										onChange={(e) =>
											handleColorChange(index, "name", e.target.value)
										}
										className="form-input"
										placeholder="e.g. Red, Blue"
										required
									/>
									<img
										src={`http://localhost:5000/${color.image}`}
										alt=""
										width="100%"
										height={"200px"}
										style={{ objectFit: "cover" , marginTop:"20px"}}
									/>
								</div>
								<div className="form-group">
									<label className="form-label">Color Image</label>
									<div className="file-upload">
										<label className="file-upload-label">
											{color.image?.name || "Choose File"}
											<input
												type="file"
												onChange={(e) =>
													handleFileChange(index, e.target.files[0])
												}
												className="file-input"
												accept="image/*"
											/>
										</label>
									</div>
								</div>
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
							}
							className="add-color-btn">
							+ Add Another Color
						</button>
					</div>
				</div>

				<div className="form-actions">
					<button type="submit" className="submit-btn">
						{isUpdateMode ? "Update Product" : "Add Product"}
					</button>
				</div>
			</form>
		</div>
	);
};

export default BaseProductForm;
