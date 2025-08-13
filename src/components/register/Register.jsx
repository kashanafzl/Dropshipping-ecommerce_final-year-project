import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Replacing useHistory with useNavigate
import "../login/login.css"; // Ensure this CSS file is available or update accordingly.

export default function Register() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [name, setname] = useState(""); // New state for full name
	const [errorMessage, setErrorMessage] = useState("");
	const navigate = useNavigate(); // Hook to navigate to other pages

	// Handle input changes for full name, email, and password
	const handlenameChange = (e) => setname(e.target.value);
	const handleEmailChange = (e) => setEmail(e.target.value);
	const handlePasswordChange = (e) => setPassword(e.target.value);

	// Function to handle form submission (register)
	const handleSubmit = async (e) => {
		e.preventDefault();

		if (email && password && name) {
			try {
				const response = await fetch("http://localhost:5000/signup", {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ name, email, password }),
				});
				const data = await response.json();

				console.log(data);

				if (response.ok) {
					// Save token and user data to localStorage
					localStorage.setItem("authToken", data.token);
					localStorage.setItem("userData", JSON.stringify(data.user));

					alert("Registration successful!");
					navigate("/");
				} else {
					setErrorMessage(data.message || "Registration failed.");
				}
			} catch (error) {
				console.error("Error:", error);
				setErrorMessage("Something went wrong. Try again later.");
			}
		} else {
			setErrorMessage("All fields are required.");
		}
	};

	function handleLoginWithGoogle() {
		window.open("http://localhost:5000/auth/google", "_self");
	}

	return (
		<div className="w-100 d-flex vh-100 flex-column  flex-md-row">
			<div className="w-100 w-md-50 bg-secondary h-100">
				<img
					src="https://i.pinimg.com/736x/62/7b/e0/627be005400fc0399dc1d58831896064.jpg"
					alt=""
					className="w-100 h-100 object-fit-cover object-position-top"
				/>
			</div>
			<div className="w-100 w-md-50 h-fit p-2 px-5 d-flex flex-column gap-1">
				<div className="py-0 d-flex justify-content-end">
					<button
						className="py-2 px-4 mt-4 rounded sdmnfmsd"
						onClick={() => navigate("/login")}>
						Go to Login
					</button>
				</div>
				<div className="w-100 d-flex h-100 ">
					<div className="smdkflsd">
						<h2>Register</h2>
						<p className="mb-0">Create an account to enjoy our services.</p>

						<form
							action=""
							onSubmit={handleSubmit}
							className="d-flex flex-column gap-4 sdafsd32">
							<div className="musadf">
								<label htmlFor="name">Full Name:</label>
								<input
									type="text"
									id="name"
									value={name}
									onChange={handlenameChange}
									placeholder="Enter your full name"
									required
								/>
							</div>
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
								<input type="checkbox" id="rememberMe" />
								<p className="mb-0">Remember me</p>
							</div>
							<button type="submit" className="sdfasdf">
								Register
							</button>
						</form>
						<div className="ore">__ Or Sign in With __</div>
						<button onClick={handleLoginWithGoogle} className="sda234fasdfsafs">
							Login With Google
						</button>
						{errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
					</div>
				</div>
			</div>
		</div>
	);
}
