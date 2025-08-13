import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
// Replacing useHistory with useNavigate
import "./login.css";
export default function Login() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errorMessage, setErrorMessage] = useState("");
	const navigate = useNavigate(); // Hook to navigate to other pages

	// Function to handle email input changes
	const handleEmailChange = (e) => setEmail(e.target.value);

	// Function to handle password input changes
	const handlePasswordChange = (e) => setPassword(e.target.value);

	// Function to check if the session has expired
	const checkSessionExpiry = () => {
		const userData = localStorage.getItem("userData");

		// Check if userData exists and is a valid JSON string
		if (userData) {
			try {
				const parsedUserData = JSON.parse(userData);
				const currentTime = new Date().getTime();
				const timeElapsed = currentTime - parsedUserData.timestamp;

				// If more than 2 hours (7200000 milliseconds) have passed, remove the data
				if (timeElapsed > 7200000) {
					localStorage.removeItem("userData");
					alert("Session expired. Please log in again.");
					navigate("/login"); // Redirect to login page
				}
			} catch (err) {
				// Handle invalid JSON data
				console.error("Invalid user data in localStorage:", err);
				localStorage.removeItem("userData"); // Optionally, clear invalid data
				alert("Session data is corrupted. Please log in again.");
				navigate("/login"); // Redirect to login page
			}
		} else {
			console.log("No user data found in localStorage.");
		}
	};

	// Check if session has expired when the component loads
	useEffect(() => {
		checkSessionExpiry();
	}, [navigate]);

	// Function to handle form submission (login)
	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			const response = await axios.post("http://localhost:5000/login", {
				email,
				password,
			});

			// Assuming the response includes a token
			const token = response.data.token;

			// Save to localStorage
			localStorage.setItem("authToken", token);

			// Navigate to homepage or dashboard
			navigate("/");
		} catch (error) {
			console.error("Login failed:", error);
			alert("Login failed. Please check your credentials.");
		}
	};
	function handleLoginWithGoogle() {
		window.open("http://localhost:5000/auth/google", "_self");
	}
	// here we user bootstrap to create a login form
	// here we use bootstrap to create a login form

	return (
		<div className="w-100 d-flex vh-100 flex-column  flex-md-row">
			<div className="w-100 w-md-50 bg-secondary h-100 sdsdf1fsdf">
				<img
					src="https://i.pinimg.com/736x/62/7b/e0/627be005400fc0399dc1d58831896064.jpg"
					alt=""
					className="w-100 h-100 object-fit-cover object-position-top"
				/>
			</div>
			<div className=" w-100 w-md-50  h-fit p-2 px-5 d-flex flex-column gap-1  ">
				<div className=" py-0 d-flex justify-content-end">
					<button
						className="py-2 px-4 mt-4 rounded sdmnfmsd"
						onClick={() => navigate("/register")}>
						Register
					</button>
				</div>
				<div className="w-100 d-flex  h-100">
					<div className="smdkflsd ">
						<h2>Welcome Back!</h2>
						<p className="mb-0">
							Discover a world of natural remedies with our expert herbalists
						</p>
						<form
							action=""
							onSubmit={handleSubmit}
							className="d-flex flex-column gap-4 sdafsd32">
							<div className="musadf">
								<label htmlFor="email">Email:</label>
								<input
									type="email"
									id="email"
									value={email}
									onChange={handleEmailChange}
									placeholder="Enter your email"
									required
								/>
							</div>
							<div className="musadf">
								<label htmlFor="password">Password:</label>
								<input
									type="password"
									id="password"
									value={password}
									onChange={handlePasswordChange}
									placeholder="Enter your password"
									required
								/>
							</div>
							<div className="remeavdfs d-flex gap-3 align-items-center">
								<input type="checkbox" name="" id="" className="" />
								<p className="mb-0">Remember me</p>
							</div>
							<button type="submit" className="sdfasdf">
								Login
							</button>
						</form>
						<div className="ore">__ Or Sign in With __</div>
						<button className="sda234fasdfsafs" onClick={handleLoginWithGoogle}>
							Login With Google
						</button>
						{errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
					</div>
				</div>
			</div>
		</div>
	);
}
