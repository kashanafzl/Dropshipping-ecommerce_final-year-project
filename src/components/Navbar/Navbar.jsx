import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import { Icon } from "@iconify/react";
import MainCard from "../MainCard/MainCard"; // Import the MainCard component
import logo from "../../image/asahillog.png";
import "./navbar.css";

export default function Navbar({
	cart,
	likedItems,
	addToCart,
	deleteFromCart,
	products,
}) {
	const [search, setSearch] = useState(false);
	const [cartOpen, setCartOpen] = useState(true);
	const [menuOpen, setMenuOpen] = useState(true);
	const [likeItemOpen, setLikeItemOpen] = useState(true);
	const [searchQuery, setSearchQuery] = useState("");
	const [name, setName] = useState("");
	const [role, setRole] = useState("");
	// State for search query
	const navigate = useNavigate();
	console.log(role);
	useEffect(() => {
		const queryParams = new URLSearchParams(window.location.search);
		const tokenFromURL = queryParams.get("token");

		// If there's a token in the URL, store it in localStorage and navigate
		if (tokenFromURL) {
			localStorage.setItem("authToken", tokenFromURL);
			navigate("/"); // redirect to clean the URL
		}

		// Get the token from localStorage
		const token = localStorage.getItem("authToken");

		// Check if the token exists before attempting to decode
		if (token) {
			try {
				// Decode the token using jwtDecode
				const decoded = jwtDecode(token);

				// Set the name from the decoded token
				setName(decoded.name);
				setRole(decoded.role); // <-- set the name here
				console.log("Logged in as:", decoded.name);
			} catch (err) {
				// Handle invalid token (e.g., expired or malformed)
				console.error("Invalid token:", err);
				localStorage.removeItem("authToken"); // Optionally remove invalid token
			}
		} else {
			console.warn("No token found in localStorage.");
		}
	}, [navigate]);

	// Toggle functions
	function toggleSearch() {
		setSearch(!search);
	}
	function toggleCart() {
		setCartOpen(!cartOpen);
	}
	function toggleMenu() {
		setMenuOpen(!menuOpen);
	}
	function toggleLikeItem() {
		setLikeItemOpen(!likeItemOpen);
	}

	// Filter data based on search query
	const filteredData = products?.filter((product) =>
		product.name.toLowerCase().includes(searchQuery.toLowerCase())
	);

	const total = cart
		? cart
				?.filter((item) => item.original_price && item.quantity) // Ensure price & quantity exist
				?.reduce(
					(total, item) =>
						total + Number(item.original_price) * Number(item.quantity),
					0
				)
		: 0;

	function handleclickedLigin() {
		navigate("/login");
	}
	console.log(name);
	function handleLogout() {
		alert("Logged out successfully");

		// Remove the auth token from localStorage
		localStorage.removeItem("authToken");

		// Reset the name (clear user data)
		setName("");

		// Redirect to the homepage
		navigate("/");

		// Reload the page (this step may not be needed as the navigate already redirects)
		// window.location.reload();
	}

	console.log("name", name);
	return (
		<div className="main-navbar">
			{/* 🔹 Cart Sidebar */}
			<div className={`cart-sidebar ${cartOpen ? "cart-active" : ""}`}>
				<div className="shopcart-main">
					<h2>Shopping Cart</h2>
					<Icon
						icon="basil:cross-outline"
						width="32"
						height="32"
						onClick={toggleCart}
					/>
				</div>
				<div className="lin"></div>
				<div className="forscolly">
					{cart?.length > 0 ? (
						cart.map((item, index) => (
							<div className="image-icon-content" index={index}>
								<div className="image-content">
									<img
										className="cart-image"
										src={`http://localhost:5000/${item.details.color[0].image}`}
										alt=""
									/>

									<div className="msdf">
										<h4>{item.name}</h4>
										<p>
											<span>{item.quantity} </span> X Rs{" "}
											{item.quantity * item.original_price}
										</p>
									</div>
								</div>
								<button
									className="cross-outline"
									onClick={() => deleteFromCart(item.id)}>
									<Icon icon="basil:cross-outline" width="32" height="32" />
								</button>
							</div>
						))
					) : (
						<p>No items in cart</p>
					)}
				</div>
				<div className="sadklsdafP">
					<h6>Subtotal</h6>
					<p>Rs{total}</p>
				</div>
				<div className="btndivesdaf">
					<button>
						<Link to={"/cart"}>Cart</Link>
					</button>
					<button>
						<Link to={"/checkout"}>Order Now</Link>
					</button>
				</div>
			</div>

			{/* 🔹 Liked Items Sidebar */}
			<div className={`cart-sidebar ${likeItemOpen ? "cart-active" : ""}`}>
				<div className="shopcart-main">
					<h2>Liked Items</h2>
					<Icon
						icon="basil:cross-outline"
						width="32"
						height="32"
						onClick={toggleLikeItem}
					/>
				</div>
				{likedItems?.length > 0 ? (
					likedItems.map((item, index) => (
						<div className="image-icon-content" index={index}>
							<div className="image-content">
								<img
									className="cart-image"
									src={`http://localhost:5000/${item.details.color[0].image}`}
									alt=""
								/>

								<div className="msdf">
									<h4>{item.name}</h4>
								</div>
							</div>
						</div>
					))
				) : (
					<p>No items in likedItems</p>
				)}
			</div>

			{/* 🔹 Right Sidebar (Nav Links) */}
			<div className={`nav-sidebar ${menuOpen ? "menu-active" : ""}`}>
				<ul>
					<li>
						<Link to="/">Home</Link>
					</li>
					<li>
						<Link to="/shop">Dropshipping Product</Link>
					</li>
					<li>
						<Link to="/about">About</Link>
					</li>
					<li>
						<Link to="/contact">Contact</Link>
					</li>
					{name && role === "admin" && (
						<li>
							<Link to="/admin">Admin Dashboard</Link>
						</li>
					)}
					{name && role !== "admin" && (
						<li>
							<Link to="/user-order">User Order</Link>
						</li>
					)}
				</ul>
				<button onClick={toggleMenu}>Close Menu</button>
			</div>

			{/* 🔹 Search Bar */}
			<div className={`Search-Main ${search ? "active-search" : ""}`}>
				<div className="cross-icons" onClick={toggleSearch}>
					<Icon
						icon="iconamoon:close-duotone"
						width="24"
						height="24"
						className="cross-icon"
						onClick={toggleSearch}
					/>
				</div>

				<div className="Search-input">
					<input
						type="text"
						placeholder="Search here ....."
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)} // Update search query
					/>
					<button className="search-btn">Search</button>
				</div>

				{/* Display filtered MainCard components only when search is active and searchQuery is not empty */}
				{search && searchQuery && (
					<div className="search-results product-grid">
						{filteredData.map((product) => (
							<MainCard
								key={product.id}
								product={product}
								toggleLike={toggleLikeItem}
								addToCart={addToCart}
								likedItems={likedItems}
							/>
						))}
					</div>
				)}
			</div>

			{/* 🔹 Navbar */}
			<div className="nav-logo">
				<img src={logo} alt="" />

				<div className="iconmenu">
					<Icon
						icon="ci:menu-alt-01"
						width="24"
						height="24"
						onClick={toggleMenu}
					/>
				</div>
			</div>

			<ul className="nav-ul">
				<li>
					<Link to="/">Home</Link>
				</li>
				<li>
					<Link to="/shop">Dropshipping Product</Link>
				</li>
				<li>
					<Link to="/about">About</Link>
				</li>
				<li>
					<Link to="/contact">Contact</Link>
				</li>
				{name && role === "admin" && (
					<li>
						<Link to="/admin">Admin Dashboard</Link>
					</li>
				)}
				{name && role !== "admin" && (
					<li>
						<Link to="/user-order">User Order</Link>
					</li>
				)}
			</ul>

			<div className="nav-button">
				{/* {name && (
					<button
						className="isdfosd"
						onClick={() => handleclickedLigin()}
						style={{ cursor: "pointer" }}>
						<Icon icon="bi:person-x-fill" width="24" height="24" />
					</button>
				) || (
					<button
						className="isdfosd"
						onClick={() => handlelogout()}
						style={{ cursor: "pointer" }}>
						<Icon icon="ant-design:logout-outlined" width="24" height="24" />
					</button>
				)} */}
				{!name ? (
					<button
						className="isdfosd"
						onClick={() => handleclickedLigin()}
						style={{ cursor: "pointer" }}>
						<Icon icon="bi:person-x-fill" width="24" height="24" />
					</button>
				) : (
					<button
						className="isdfosd"
						onClick={() => handleLogout()}
						style={{ cursor: "pointer" }}>
						<Icon icon="ant-design:logout-outlined" width="24" height="24" />
					</button>
				)}

				<Icon
					icon="iconoir:search"
					width="24"
					height="24"
					onClick={toggleSearch}
				/>
				<div className="coutreltive">
					{likedItems?.length > 0 && (
						<div className="">{likedItems?.length}</div>
					)}
					<Icon
						icon={
							likedItems?.length > 0
								? "majesticons:heart"
								: "majesticons:heart-line"
						}
						width="24"
						height="24"
						onClick={toggleLikeItem}
					/>
				</div>
				<div className="coutreltive">
					{cart?.length > 0 && <div className="">{cart?.length}</div>}
					<Icon
						icon="mynaui:cart"
						width="24"
						height="24"
						onClick={toggleCart}
					/>
				</div>
			</div>
		</div>
	);
}
