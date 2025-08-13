import React, { useState, useCallback, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import Home from "./components/landPage/Home";
import Shop from "./components/shop/Shop";
import SingleItem from "./components/singleItem/SingleItem";
import Cart from "./components/cart/Cart";
import Checkout from "./components/checkout/Checkout";
import Contact from "./components/contact/Contact";
import About from "./components/about/About";
import toast, { Toaster } from "react-hot-toast";
import CreateProduct from "./components/CreateProduct";
import UpdateProduct from "./components/UpdateProduct";
import AdminProduct from "./components/admin/AdminProduct";
import Login from "./components/login/Login";
import Register from "./components/register/Register";
import Order from "./components/order/Order";
import { jwtDecode } from "jwt-decode";

// Protected Route Component with role-based access
const ProtectedRoute = ({ children, requiredRoles = [] }) => {
	const token = localStorage.getItem("authToken");

	if (!token) {
		toast.error("Please login to access this page");
		return <Navigate to="/login" replace />;
	}

	try {
		const decoded = jwtDecode(token);
		const userRole = decoded.role || "user";

		if (requiredRoles.length > 0 && !requiredRoles.includes(userRole)) {
			toast.error("You don't have permission to access this page");
			return <Navigate to="/" replace />;
		}

		return children;
	} catch (error) {
		console.error("Invalid token:", error);
		toast.error("Session expired. Please login again");
		return <Navigate to="/login" replace />;
	}
};

export default function App() {
	const [cart, setCart] = useState([]);
	const [likedItems, setLikedItems] = useState([]);
	const [selectedSize, setSelectedSize] = useState("L");
	const [quantity, setQuantity] = useState(1);
	const [products, setProducts] = useState([]);
	const [user, setUser] = useState(null);

	// Check authentication on app load
	useEffect(() => {
		const checkAuth = () => {
			const token = localStorage.getItem("authToken");
			if (token) {
				try {
					const decoded = jwtDecode(token);
					setUser(decoded);
				} catch (error) {
					console.error("Invalid token:", error);
					localStorage.removeItem("authToken");
				}
			}
		};

		checkAuth();
	}, []);

	// Fetch all products when the component mounts
	useEffect(() => {
		const fetchProducts = async () => {
			try {
				const response = await axios.get("http://localhost:5000/api/products");
				setProducts(response.data);
			} catch (error) {
				console.error("Error fetching products: ", error);
				toast.error("Failed to fetch products");
			}
		};

		fetchProducts();
	}, []);

	// Toggle like functionality
	const toggleLike = useCallback((product) => {
		setLikedItems((prevLikedItems) => {
			const isLiked = prevLikedItems.some((item) => item.id === product.id);

			if (isLiked) {
				toast.success("Item removed from wishlist!", {
					id: `like-${product.id}`,
				});
				return prevLikedItems.filter((item) => item.id !== product.id);
			} else {
				toast.success("Item added to wishlist!", { id: `like-${product.id}` });
				return [...prevLikedItems, product];
			}
		});
	}, []);

	const addToCart = useCallback(
		(product) => {
			const finalSize = selectedSize || "XL";
			if (!finalSize) {
				toast.error("Please select a size before adding to cart.");
				return;
			}
			const cartItem = { ...product, selectedSize: finalSize, quantity };

			setCart((prevCart) => {
				const existingItem = prevCart.find((item) => item.id === cartItem.id);
				if (existingItem) {
					return prevCart.map((item) =>
						item.id === cartItem.id
							? { ...item, quantity: cartItem.quantity }
							: item
					);
				} else {
					return [...prevCart, cartItem];
				}
			});

			toast.success("Item added to cart!");
		},
		[selectedSize, quantity]
	);

	const deleteFromCart = useCallback((productId) => {
		setCart((prevCart) => {
			const updatedCart = prevCart.filter((item) => item.id !== productId);
			if (prevCart.length !== updatedCart.length) {
				toast.success("Item removed from cart!", { id: `delete-${productId}` });
			}
			return updatedCart;
		});
	}, []);

	// Handle success after product creation/update
	const handleProductSuccess = () => {
		toast.success("Product operation successful!");
	};

	// Handle logout
	const handleLogout = () => {
		localStorage.removeItem("authToken");
		setUser(null);
		toast.success("Logged out successfully");
	};

	return (
		<BrowserRouter>
			<Toaster />

			<Routes>
				{/* Public Routes */}
				<Route
					path="/"
					element={
						<Home
							cart={cart}
							addToCart={addToCart}
							likedItems={likedItems}
							toggleLike={toggleLike}
							deleteFromCart={deleteFromCart}
							products={products}
							user={user}
							onLogout={handleLogout}
						/>
					}
				/>
				<Route
					path="/shop"
					element={
						<Shop
							cart={cart}
							likedItems={likedItems}
							toggleLike={toggleLike}
							addToCart={addToCart}
							deleteFromCart={deleteFromCart}
							products={products}
							user={user}
						/>
					}
				/>
				<Route
					path="/shop/:id"
					element={
						<SingleItem
							cart={cart}
							setCart={setCart}
							likedItems={likedItems}
							toggleLike={toggleLike}
							selectedSize={selectedSize}
							setSelectedSize={setSelectedSize}
							quantity={quantity}
							setQuantity={setQuantity}
							addToCart={addToCart}
							deleteFromCart={deleteFromCart}
							products={products}
							user={user}
						/>
					}
				/>
				<Route
					path="/cart"
					element={
						<Cart
							cart={cart}
							likedItems={likedItems}
							deleteFromCart={deleteFromCart}
							products={products}
							user={user}
						/>
					}
				/>
				<Route
					path="/checkout"
					element={
						<ProtectedRoute>
							<Checkout
								cart={cart}
								likedItems={likedItems}
								deleteFromCart={deleteFromCart}
								products={products}
								user={user}
							/>
						</ProtectedRoute>
					}
				/>
				<Route
					path="/contact"
					element={
						<Contact
							cart={cart}
							likedItems={likedItems}
							deleteFromCart={deleteFromCart}
							products={products}
							user={user}
						/>
					}
				/>
				<Route
					path="/about"
					element={
						<About
							cart={cart}
							likedItems={likedItems}
							deleteFromCart={deleteFromCart}
							products={products}
							user={user}
						/>
					}
				/>
				<Route path="/login" element={<Login setUser={setUser} />} />
				<Route path="/register" element={<Register setUser={setUser} />} />

				{/* Admin Routes - Protected by role */}
				<Route
					path="/admin"
					element={
						<ProtectedRoute requiredRoles={["admin"]}>
							<AdminProduct
								product={products}
								user={user}
								onLogout={handleLogout}
							/>
						</ProtectedRoute>
					}
				/>
				<Route
					path="/create-product"
					element={
						<ProtectedRoute requiredRoles={["admin"]}>
							<CreateProduct onSuccess={handleProductSuccess} user={user} />
						</ProtectedRoute>
					}
				/>
				<Route
					path="/update-product/:id"
					element={
						<ProtectedRoute requiredRoles={["admin"]}>
							<UpdateProduct onSuccess={handleProductSuccess} user={user} />
						</ProtectedRoute>
					}
				/>
				<Route
					path="/user-order"
					element={
						<ProtectedRoute>
							<Order onSuccess={handleProductSuccess} user={user} />
						</ProtectedRoute>
					}
				/>

				{/* 404 Page */}
				<Route path="*" element={<Navigate to="/" replace />} />
			</Routes>
		</BrowserRouter>
	);
}
