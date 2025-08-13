import React, { useState } from "react";
import Navbar from "../Navbar/Navbar";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react/dist/iconify.js";
import "./contact.css";
import Footer from "../Footer/Footer";

export default function Contact({
	cart,
	likedItems,
	deleteFromCart,
	products,
}) {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		subject: "",
		message: "",
	});
	const [errors, setErrors] = useState({});

	const validateForm = () => {
		let errors = {};
		if (!formData.name.trim()) errors.name = "Name is required";
		if (!formData.email.trim()) {
			errors.email = "Email is required";
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
			errors.email = "Invalid email format";
		}
		if (!formData.message.trim()) errors.message = "Message is required";
		setErrors(errors);
		return Object.keys(errors).length === 0;
	};

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!validateForm()) return;
		try {
			const response = await fetch("http://localhost:3002/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(formData),
			});
			if (response.ok) {
				alert("Message sent successfully");
				setFormData({ name: "", email: "", subject: "", message: "" });
			} else {
				alert("Failed to send message");
			}
		} catch (error) {
			alert("An error occurred");
		}
	};

	return (
		<div>
			<Navbar
				cart={cart}
				likedItems={likedItems}
				deleteFromCart={deleteFromCart}
				products={products}
			/>
			<div className="shop-image-main">
				<div className="shop-top-content">
					<h2>Contact</h2>
					<div className="shop-h4-p">
						<h4>
							<Link to={"/"}>Home</Link>
						</h4>
						<Icon
							className="icons"
							icon="material-symbols:arrow-forward-ios-rounded"
						/>
						<h4>Contact</h4>
					</div>
				</div>
				<div className="shop-image-div"></div>
			</div>
			<div className="contact-heading">
				<div className="contact-headingp">
					<h2>Get In Touch With Us</h2>
					<p>
						For More Information About Our Product & Services. Please Feel Free
						To Drop Us An Email. Our Staff Always Be There To Help You Out. Do
						Not Hesitate!
					</p>
				</div>
			</div>
			<div className="location-farm">
				<div className="location">
					<div className="location-icon">
						<Icon
							className="icons"
							icon="tdesign:location-filled"
							width="24"
							height="24"
						/>
						<div>
							<h3>Address</h3>
							<p>236 5th SE Avenue, New York NY10000, United States</p>
						</div>
					</div>
					<div className="phone-icon">
						<Icon
							className="icons"
							icon="solar:phone-bold"
							width="24"
							height="24"
						/>
						<div>
							<h3>Address</h3>
							<p>236 5th SE Avenue, New York NY10000, United States</p>
						</div>
					</div>
					<div className="time-icon">
						<Icon
							className="icons"
							icon="famicons:time"
							width="24"
							height="24"
						/>
						<div>
							<h3>Address</h3>
							<p>236 5th SE Avenue, New York NY10000, United States</p>
						</div>
					</div>
				</div>
				<div className="">
					<form onSubmit={handleSubmit} className="farm-contact">
						<p>Name</p>
						<input
							type="text"
							name="name"
							placeholder="Abc"
							value={formData.name}
							onChange={handleChange}
						/>
						{errors.name && <p className="error">{errors.name}</p>}
						<p>Email address</p>
						<input
							type="text"
							name="email"
							placeholder="Abc@def.com"
							value={formData.email}
							onChange={handleChange}
						/>
						{errors.email && <p className="error">{errors.email}</p>}
						<p>Subject</p>
						<input
							type="text"
							name="subject"
							placeholder="This is an optional"
							value={formData.subject}
							onChange={handleChange}
						/>
						<p>Message</p>
						<textarea
							name="message"
							placeholder="Hi! I’d like to ask about"
							value={formData.message}
							onChange={handleChange}></textarea>
						{errors.message && <p className="error">{errors.message}</p>}
						<button type="submit">Submit</button>
					</form>
				</div>
			</div>
			<Footer />
		</div>
	);
}
