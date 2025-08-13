import { useState } from "react";
import Navbar from "../Navbar/Navbar";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react/dist/iconify.js";
import Footer from "../Footer/Footer";
import { Toaster, toast } from "react-hot-toast";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import "./check.css";

export default function Checkout({
	cart,
	likedItems,
	deleteFromCart,
	products,
}) {
	const [formData, setFormData] = useState({
		name: "",
		productName: cart.map((item) => item.name).join(", "),
		email: "",
		address: {
			street: "",
			zipCode: "",
		},
		phone: "",
		actualPrice: cart.reduce(
			(total, item) => total + Number(item.original_price),
			0
		),
		sellingPrice: "",
		orderStatus: "pending",
	});

	const [errors, setErrors] = useState({});

	const validateForm = () => {
		let newErrors = {};

		if (!formData.name.trim()) newErrors.name = "Name is required";
		if (!formData.email.trim()) newErrors.email = "Email is required";
		else if (!/^\S+@\S+\.\S+$/.test(formData.email))
			newErrors.email = "Invalid email format";

		if (!formData.address.street.trim())
			newErrors.street = "Street address is required";
		if (!formData.address.zipCode.trim())
			newErrors.zipCode = "ZIP code is required";
		else if (!/^\d+$/.test(formData.address.zipCode))
			newErrors.zipCode = "ZIP code must be numbers only";

		if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
		else if (!/^\d{10,15}$/.test(formData.phone))
			newErrors.phone = "Phone number must be 10-15 digits";

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!validateForm()) return;

		try {
			const token = localStorage.getItem("authToken");
			let userid = "";
			if (token) {
				const decoded = jwtDecode(token);
				userid = decoded.id;
			}

			const orderData = {
				...formData,
				userid: userid || "guest",
				productName: cart.map((item) => item.name).join(", "),

				actualPrice: cart.reduce(
					(total, item) => total + Number(item.original_price),
					0
				),
			};

			await axios.post("http://localhost:5000/api/customers", orderData, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});

			toast.success("Order placed successfully!");
			// Clear cart or redirect user here
		} catch (err) {
			console.error("Order submission failed:", err);
			toast.error(err.response?.data?.message || "Failed to place order");
		}
	};

	return (
		<div>
			<Toaster />
			<Navbar
				cart={cart}
				likedItems={likedItems}
				deleteFromCart={deleteFromCart}
				products={products}
			/>

			<div className="shop-image-main">
				<div className="shop-top-content">
					<h2>Checkout</h2>
					<div className="shop-h4-p">
						<h4>
							<Link to={"/"}>Home</Link>
						</h4>
						<Icon icon="material-symbols:arrow-forward-ios-rounded" />
						<h4>Checkout</h4>
					</div>
				</div>
				<div className="shop-image-div"></div>
			</div>

			{cart?.length <= 0 && <div className="notitem">No item in cart</div>}

			{cart?.length > 0 && (
				<div className="checkout-main">
					<form className="leftsidefrom" onSubmit={handleSubmit}>
						<h2>Billing details</h2>

						<div className="form-group">
							<h4>Full Name</h4>
							<input
								type="text"
								value={formData.name}
								onChange={(e) =>
									setFormData({ ...formData, name: e.target.value })
								}
							/>
							{errors.name && <p className="error">{errors.name}</p>}
						</div>

						<div className="form-group">
							<h4>Email address</h4>
							<input
								type="email"
								value={formData.email}
								onChange={(e) =>
									setFormData({ ...formData, email: e.target.value })
								}
							/>
							{errors.email && <p className="error">{errors.email}</p>}
						</div>

						<div className="form-group">
							<h4>Street Address</h4>
							<input
								type="text"
								value={formData.address.street}
								onChange={(e) =>
									setFormData({
										...formData,
										address: { ...formData.address, street: e.target.value },
									})
								}
							/>
							{errors.street && <p className="error">{errors.street}</p>}
						</div>

						<div className="form-group">
							<h4>ZIP Code</h4>
							<input
								type="text"
								value={formData.address.zipCode}
								onChange={(e) =>
									setFormData({
										...formData,
										address: { ...formData.address, zipCode: e.target.value },
									})
								}
							/>
							{errors.zipCode && <p className="error">{errors.zipCode}</p>}
						</div>

						<div className="form-group">
							<h4>Phone Number</h4>
							<input
								type="tel"
								value={formData.phone}
								onChange={(e) =>
									setFormData({ ...formData, phone: e.target.value })
								}
							/>
							{errors.phone && <p className="error">{errors.phone}</p>}
						</div>
						<div className="form-group">
							<h4>Sell Prices </h4>
							<input
								type="Number"
								value={formData.sellingPrice}
								onChange={(e) =>
									setFormData({ ...formData, sellingPrice: e.target.value })
								}
							/>
							{errors.sellingPrice && (
								<p className="error">{errors.sellingPrice}</p>
							)}
						</div>
					</form>

					<div className="rightsidedetials">
						<div className="detial">
							<h3>Product</h3>
							<h3>Subtotal</h3>
						</div>

						{cart.map((item, index) => (
							<div className="detial" key={index}>
								<h4>
									{item.name} × {item.quantity}
								</h4>
								<h4>
									Rs. {Number(item.original_price) * Number(item.quantity)}
								</h4>
							</div>
						))}

						<div className="detial">
							<h5>Total</h5>
							<h6>
								Rs.{" "}
								{cart.reduce(
									(total, item) =>
										total + Number(item.original_price) * Number(item.quantity),
									0
								)}
							</h6>
						</div>

						<div className="vertical-line"></div>

						<div className="detials">
							<h2>Cash on Delivery</h2>
							<p>
								Your personal data will be used to process your order and for
								other purposes described in our privacy policy.
							</p>
						</div>
						<button className="placeorder" type="submit" onClick={handleSubmit}>
							Place order
						</button>
					</div>
				</div>
			)}
			<Footer />
		</div>
	);
}
