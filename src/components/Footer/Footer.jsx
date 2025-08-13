import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import logo from "../../image/asahillog.png";
import "./footer.css";
export default function Footer() {
	// State to hold the email value and validation error
	const [email, setEmail] = useState("");
	const [error, setError] = useState("");

	// Email validation regex
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	// Function to handle email input change
	const handleEmailChange = (e) => {
		setEmail(e.target.value);
	};

	// Function to handle subscribe button click
	const handleSubscribe = async () => {
		// Check if the email is valid
		if (!emailRegex.test(email)) {
			setError("Please enter a valid email address.");
			return;
		}

		// Clear any previous error message
		setError("");

		// Check if the email is already in localStorage
		const storedEmail = localStorage.getItem("subscribedEmail");

		if (storedEmail === email) {
			toast.success("Email already exists");
			setEmail("");
			return;
		}

		// Prepare the request payload
		const data = { email };

		// Call the API to subscribe the email
		try {
			const response = await fetch("http://localhost:5000/subscribers", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			});

			console.log("Response status:", response.status);
			// Handle the response from the server
			if (response.ok) {
				// If status 200 (new subscriber)

				await response.json();
				toast.success("Successfully subscribed!");

				// Store the email in localStorage after successful subscription
				localStorage.setItem("subscribedEmail", email);

				setEmail(""); // Reset email input
			} else if (response.status === 201) {
				// If status 201 (email already exists on server)
				const errorData = await response.json();
				toast.success(errorData.message || "Email already exists.");
			} else {
				const errorData = await response.json();
				alert(errorData.message || "Subscription failed. Please try again.");
			}
		} catch (error) {
			console.error("Error subscribing:", error);
			alert("An error occurred. Please try again later.");
		}
	};

	return (
		<footer>
			<div className="logo-side">
				<img src={logo} alt="" />
				<p>400 University Drive Suite 200 Coral Gables, FL 33134 USA</p>
			</div>
			<div className="link-side1">
				<p className="headingLN">Links</p>
				<p>
					<Link>Home</Link>
				</p>
				<p>
					<Link>Shop</Link>
				</p>
				<p>
					<Link>Blogs</Link>
				</p>
			</div>
			<div className="link-side2">
				<p className="headingLN">Help</p>
				<p>
					<Link>Abouts</Link>
				</p>
				<p>
					<Link>Contact</Link>
				</p>
			</div>
			<div className="news">
				<p className="headingLN">Newsletter</p>
				<div className="news-inputs">
					<input
						type="text"
						placeholder="Enter Your Email Address"
						value={email}
						onChange={handleEmailChange}
					/>
					<button onClick={handleSubscribe}>SUBSCRIBE</button>
				</div>
				{error && <p className="error">{error}</p>}{" "}
				{/* Display validation error */}
			</div>
		</footer>
	);
}
