import React, { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { Icon } from "@iconify/react";
import "./shop.css";
// import { useNavigate } from "react-router-dom";
import MainCard from "../MainCard/MainCard";

const ITEMS_PER_PAGE = 5; // Number of products per page

const filterProducts = (products, category, searchQuery) => {
	return products?.filter((product) => {
		// Get category from details or fallback to product.type
		const prodCategory = product.details?.category || product.type;

		// Convert both to lowercase to ensure case-insensitive comparison
		const matchesCategory =
			category === "All" ||
			prodCategory.toLowerCase() === category.toLowerCase();

		const matchesSearch = product.name
			.toLowerCase()
			.includes(searchQuery.toLowerCase());

		return matchesCategory && matchesSearch;
	});
};

export default function Shop({
	cart,
	likedItems,
	toggleLike,
	like,
	products,
	addToCart,
	deleteFromCart,
}) {
	const [selectedCategory, setSelectedCategory] = useState("All");
	console.log(selectedCategory);
	const [searchQuery, setSearchQuery] = useState("");
	const [currentPage, setCurrentPage] = useState(1); // Track current page

	const filteredProducts = filterProducts(
		products,
		selectedCategory,
		searchQuery
	);

	// Calculate pagination
	const totalPages = Math.ceil(
		(filteredProducts?.length || 0) / ITEMS_PER_PAGE
	);
	const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

	// Ensure filteredProducts is an array before calling slice
	const paginatedProducts = (
		Array.isArray(filteredProducts) ? filteredProducts : []
	).slice(startIndex, startIndex + ITEMS_PER_PAGE);

	// Handle page change
	const handlePageChange = (page) => {
		if (page >= 1 && page <= totalPages) {
			setCurrentPage(page);
		}
	};
	useEffect(() => {
		window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
	}, []);

	return (
		<div>
			<Navbar
				cart={cart}
				likedItems={likedItems}
				deleteFromCart={deleteFromCart}
				products={products}
			/>
			<div className="shop-image-main">
				<div className="shop-top-content ">
					<h2 className="mb-0">Shop</h2>
					<div className="shop-h4-p">
						<h4 className="mb-0">Home</h4>
						<Icon icon="material-symbols:arrow-forward-ios-rounded" />
						<h4 className="mb-0">Shop</h4>
					</div>
				</div>
				<div className="shop-image-div"></div>
			</div>
			{/* Filter Navbar */}
			<FulterNavbar
				searchQuery={searchQuery}
				setSearchQuery={setSearchQuery}
				selectedCategory={selectedCategory}
				setSelectedCategory={setSelectedCategory}
			/>
			{/* Product Listing */}
			<div className="product-grid">
				{paginatedProducts.length > 0 ? (
					paginatedProducts.map((product) => (
						<MainCard
							key={product.id}
							product={product}
							toggleLike={toggleLike}
							addToCart={addToCart}
							likedItems={likedItems}
							like={like}
						/>
					))
				) : (
					<p>No products found.</p>
				)}
			</div>

			{/* Pagination Controls */}
			{totalPages > 1 && (
				<div className="pagination">
					<button
						className="prev-btn"
						onClick={() => handlePageChange(currentPage - 1)}
						disabled={currentPage === 1}>
						Prev
					</button>
					{[...Array(totalPages)].map((_, index) => (
						<button
							key={index + 1}
							className={currentPage === index + 1 ? "active-btn1" : ""}
							onClick={() => handlePageChange(index + 1)}>
							{index + 1}
						</button>
					))}
					<button
						className="next-btn"
						onClick={() => handlePageChange(currentPage + 1)}
						disabled={currentPage === totalPages}>
						Next
					</button>
				</div>
			)}

			<Footer />
		</div>
	);
}

function FulterNavbar({
	selectedCategory,
	setSelectedCategory,
	searchQuery,
	setSearchQuery,
}) {
	return (
		<div className="filter-box">
			<div className="filter-navbar">
				<button
					onClick={() => setSelectedCategory("All")}
					className={selectedCategory === "All" ? "active-btn" : ""}>
					All
				</button>
				<button
					onClick={() => setSelectedCategory("Shirt")}
					className={selectedCategory === "Shirt" ? "active-btn" : ""}>
					Shirts
				</button>
				<button
					onClick={() => setSelectedCategory("Sneakers")}
					className={selectedCategory === "Shoes" ? "active-btn" : ""}>
					Sneakers
				</button>
				<button
					onClick={() => setSelectedCategory("Tracksuits")}
					className={selectedCategory === "Tracksuits" ? "active-btn" : ""}>
					Tracksuits
				</button>
			</div>

			{/* Search Input */}
			<div className="input-div-plus">
				<div className="inputsearch-">
					<Icon icon="iconamoon:search-light" width="24" height="24" />
				</div>
				<input
					type="text"
					placeholder="Search products..."
					value={searchQuery}
					onChange={(e) => setSearchQuery(e.target.value)}
					className="search-input"
				/>
			</div>
		</div>
	);
}
