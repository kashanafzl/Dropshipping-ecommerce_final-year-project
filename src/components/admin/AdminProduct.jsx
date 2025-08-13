// // import React from "react";
// // import { Link } from "react-router-dom";
// // import "./AdminProductStyles.css";
// // import toast from "react-hot-toast";

// // export default function AdminProduct({ product }) {
// // 	if (!product) {
// // 		return <h1>Loading...</h1>;
// // 	}
// // 	function handledeleteitem(id) {
// // 		console.log(id);
// // 		try {
// // 			fetch(`http://localhost:5000/api/products/${id}`, {
// // 				method: "DELETE",
// // 			})
// // 				.then((res) => res.json())
// // 				.then((data) => {
// // 					toast.detete("Product Deleted Successfully ", data);
// // 					window.location.reload();
// // 				});
// // 		} catch (error) {
// // 			console.error(error);
// // 		}
// // 	}

// // 	return (
// // 		<div className="klm_container">
// // 			<h1 className="zxc_header">Admin Products</h1>
// // 			<div className="qwe_productGrid">
// // 				{product?.map((item) => (
// // 					<div key={item.id} className="bnm_productCard">
// // 						<img
// // 							src={`http://localhost:5000/${item.details.color[0].image}`}
// // 							alt={item.name}
// // 							className="rty_productImage"
// // 						/>
// // 						<div className="vbn_productInfo">
// // 							<h3 className="dfg_productName">{item.name}</h3>
// // 							<p className="hjk_productDescription">{item.description}</p>
// // 							<p className="yui_productPrice">Rs{item.original_price}</p>
// // 						</div>
// // 						<div className="cvb_buttonContainer">
// // 							<button className="wer_updateButton">
// // 								<Link to="/updata-product" state={{ productData: item }}>
// // 									Update
// // 								</Link>
// // 							</button>
// // 							<button
// // 								className="mnb_deleteButton"
// // 								onClick={() => handledeleteitem(item._id)}>
// // 								Delete
// // 							</button>
// // 						</div>
// // 					</div>
// // 				))}
// // 			</div>
// // 		</div>
// // 	);
// // }

// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import "./AdminProductStyles.css";
// import { Toaster, toast } from "react-hot-toast";

// export default function AdminProduct({ product }) {
// 	const [orders, setOrders] = useState([]);
// 	const [loading, setLoading] = useState(true);

// 	useEffect(() => {
// 		fetchOrders();
// 	}, []);

// 	const fetchOrders = async () => {
// 		try {
// 			const response = await fetch("http://localhost:5000/api/customers");
// 			const data = await response.json();
// 			setOrders(data);
// 			setLoading(false);
// 		} catch (error) {
// 			console.error("Error fetching orders:", error);
// 			toast.error("Failed to load orders");
// 			setLoading(false);
// 		}
// 	};

// 	const handleDeleteItem = async (id) => {
// 		try {
// 			const response = await fetch(`http://localhost:5000/api/products/${id}`, {
// 				method: "DELETE",
// 			});
// 			const data = await response.json();
// 			toast.success("Product Deleted Successfully");
// 			window.location.reload();
// 		} catch (error) {
// 			console.error(error);
// 			toast.error("Failed to delete product");
// 		}
// 	};

// 	const updateOrderStatus = async (orderId, newStatus) => {
// 		try {
// 			const response = await fetch(
// 				`http://localhost:5000/api/orders/${orderId}`,
// 				{
// 					method: "PATCH", // Changed from POST to PATCH
// 					headers: {
// 						"Content-Type": "application/json",
// 					},
// 					body: JSON.stringify({ orderStatus: newStatus }),
// 				}
// 			);
// 			console.log(response);

// 			if (!response.ok) {
// 				throw new Error(await response.text());
// 			}

// 			const data = await response.json();
// 			toast.success(`Order status updated to ${newStatus}`);
// 			fetchOrders(); // Refresh orders
// 		} catch (error) {
// 			console.error("Error updating order status:", error);
// 			toast.error(error.message || "Failed to update order status");
// 		}
// 	};

// 	if (loading) {
// 		return <h1>Loading...</h1>;
// 	}

// 	return (
// 		<div className="admin-dashboard">
// 			<Toaster />
// 			<div className="admin-header">
// 				<h1>Admin Dashboard</h1>
// 				<div className="admin-actions">
// 					<Link to="/create-product" className="create-product-btn">
// 						Create New Product
// 					</Link>
// 				</div>
// 			</div>

// 			<div className="admin-sections">
// 				{/* Products Section */}
// 				<section className="product-management">
// 					<h2>Product Management</h2>
// 					<div className="product-grid">
// 						{product?.map((item) => (
// 							<div key={item.id} className="product-card">
// 								<img
// 									src={`http://localhost:5000/${item.details.color[0].image}`}
// 									alt={item.name}
// 									className="product-image"
// 								/>
// 								<div className="product-info">
// 									<h3>{item.name}</h3>
// 									<p>{item.description}</p>
// 									<p>Rs {item.original_price}</p>
// 								</div>
// 								<div className="product-actions">
// 									<button className="update-btn">
// 										<Link to="/update-product" state={{ productData: item }}>
// 											Update
// 										</Link>
// 									</button>
// 									<button
// 										className="delete-btn"
// 										onClick={() => handleDeleteItem(item._id)}>
// 										Delete
// 									</button>
// 								</div>
// 							</div>
// 						))}
// 					</div>
// 				</section>

// 				{/* Orders Section */}
// 				<section className="order-management">
// 					<h2>Order Management</h2>
// 					<div className="order-list">
// 						{orders.length > 0 ? (
// 							<table className="orders-table">
// 								<thead>
// 									<tr>
// 										<th>Order ID</th>
// 										<th>Customer</th>
// 										<th>Products</th>
// 										<th>Total</th>
// 										<th>Status</th>
// 										<th>Actions</th>
// 									</tr>
// 								</thead>
// 								<tbody>
// 									{orders.map((order) => (
// 										<tr key={order._id}>
// 											<td>{order._id.slice(-6)}</td>
// 											<td>{order.name}</td>
// 											<td>{order.productName}</td>
// 											<td>Rs {order.actualPrice}</td>
// 											<td>
// 												<span className={`status-badge ${order.orderStatus}`}>
// 													{order.orderStatus}
// 												</span>
// 											</td>
// 											<td className="status-actions">
// 												<button
// 													className={`status-btn ${
// 														order.orderStatus === "pending" ? "active" : ""
// 													}`}
// 													onClick={() =>
// 														updateOrderStatus(order._id, "pending")
// 													}>
// 													Pending
// 												</button>
// 												<button
// 													className={`status-btn ${
// 														order.orderStatus === "processing" ? "active" : ""
// 													}`}
// 													onClick={() =>
// 														updateOrderStatus(order._id, "processing")
// 													}>
// 													Processing
// 												</button>
// 												<button
// 													className={`status-btn ${
// 														order.orderStatus === "delivered" ? "active" : ""
// 													}`}
// 													onClick={() =>
// 														updateOrderStatus(order._id, "delivered")
// 													}>
// 													Complete
// 												</button>
// 												<button
// 													className={`status-btn ${
// 														order.orderStatus === "cancelled" ? "active" : ""
// 													}`}
// 													onClick={() =>
// 														updateOrderStatus(order._id, "cancelled")
// 													}>
// 													Cancel
// 												</button>
// 											</td>
// 										</tr>
// 									))}
// 								</tbody>
// 							</table>
// 						) : (
// 							<p>No orders found</p>
// 						)}
// 					</div>
// 				</section>
// 			</div>
// 		</div>
// 	);
// }

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./AdminProductStyles.css";
import { Toaster, toast } from "react-hot-toast";

// Import Chart.js and react-chartjs-2 components
import { Bar, Pie } from "react-chartjs-2";
import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	BarElement,
	ArcElement, // For Pie Chart
	Title,
	Tooltip,
	Legend,
} from "chart.js";

// Register the necessary components from Chart.js
ChartJS.register(
	CategoryScale,
	LinearScale,
	BarElement,
	ArcElement, // Register ArcElement for Pie Chart
	Title,
	Tooltip,
	Legend
);

export default function AdminProduct({ product }) {
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);
	const [salesData, setSalesData] = useState({
		monthlySales: {}, // { "Jan": 100, "Feb": 150, ... }
		yearlySales: {}, // { "2023": 1000, "2024": 1500, ... }
		orderStatusDistribution: {}, // { "pending": 5, "processing": 10, ... }
	});

	useEffect(() => {
		fetchOrders();
	}, []);

	const fetchOrders = async () => {
		try {
			const response = await fetch("http://localhost:5000/api/customers"); // Assuming this endpoint fetches all customer orders
			const data = await response.json();
			setOrders(data);
			processOrderDataForCharts(data); // Process data for charts
			setLoading(false);
		} catch (error) {
			console.error("Error fetching orders:", error);
			toast.error("Failed to load orders");
			setLoading(false);
		}
	};

	// Function to process order data for chart visualization
	const processOrderDataForCharts = (orders) => {
		const monthlySales = {};
		const yearlySales = {};
		const orderStatusDistribution = {};

		const months = [
			"Jan",
			"Feb",
			"Mar",
			"Apr",
			"May",
			"Jun",
			"Jul",
			"Aug",
			"Sep",
			"Oct",
			"Nov",
			"Dec",
		];

		orders.forEach((order) => {
			// Ensure order.createdAt exists and is a valid date
			if (order.createdAt) {
				const orderDate = new Date(order.createdAt);
				const month = months[orderDate.getMonth()];
				const year = orderDate.getFullYear().toString();
				const totalAmount = order.actualPrice || 0; // Use actualPrice for sales amount

				// Monthly Sales
				if (!monthlySales[month]) {
					monthlySales[month] = 0;
				}
				monthlySales[month] += totalAmount;

				// Yearly Sales
				if (!yearlySales[year]) {
					yearlySales[year] = 0;
				}
				yearlySales[year] += totalAmount;
			}

			// Order Status Distribution
			const status = order.orderStatus
				? order.orderStatus.toLowerCase()
				: "unknown";
			if (!orderStatusDistribution[status]) {
				orderStatusDistribution[status] = 0;
			}
			orderStatusDistribution[status]++;
		});

		// Ensure all months are present in monthly sales, even if 0
		const fullMonthlySales = {};
		months.forEach((month) => {
			fullMonthlySales[month] = monthlySales[month] || 0;
		});

		setSalesData({
			monthlySales: fullMonthlySales,
			yearlySales: yearlySales,
			orderStatusDistribution: orderStatusDistribution,
		});
	};

	const handleDeleteItem = async (id) => {
		try {
			const response = await fetch(`http://localhost:5000/api/products/${id}`, {
				method: "DELETE",
			});
			const data = await response.json();
			toast.success("Product Deleted Successfully");
			window.location.reload();
		} catch (error) {
			console.error(error);
			toast.error("Failed to delete product");
		}
	};

	const updateOrderStatus = async (orderId, newStatus) => {
		try {
			const response = await fetch(
				`http://localhost:5000/api/orders/${orderId}`,
				{
					method: "PATCH",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ orderStatus: newStatus }),
				}
			);
			console.log(response);

			if (!response.ok) {
				throw new Error(await response.text());
			}

			const data = await response.json();
			toast.success(`Order status updated to ${newStatus}`);
			fetchOrders(); // Refresh orders to update chart data
		} catch (error) {
			console.error("Error updating order status:", error);
			toast.error(error.message || "Failed to update order status");
		}
	};

	if (loading) {
		return <h1>Loading...</h1>;
	}

	// Prepare data for Monthly Sales Bar Chart
	const monthlySalesChartData = {
		labels: Object.keys(salesData.monthlySales),
		datasets: [
			{
				label: "Monthly Sales (Rs)",
				data: Object.values(salesData.monthlySales),
				backgroundColor: "rgba(75, 192, 192, 0.6)",
				borderColor: "rgba(75, 192, 192, 1)",
				borderWidth: 1,
			},
		],
	};

	// Prepare data for Yearly Sales Bar Chart
	const yearlySalesChartData = {
		labels: Object.keys(salesData.yearlySales).sort(), // Sort years for consistent display
		datasets: [
			{
				label: "Yearly Sales (Rs)",
				data: Object.keys(salesData.yearlySales)
					.sort()
					.map((year) => salesData.yearlySales[year]),
				backgroundColor: "rgba(153, 102, 255, 0.6)",
				borderColor: "rgba(153, 102, 255, 1)",
				borderWidth: 1,
			},
		],
	};

	// Prepare data for Order Status Pie Chart
	const orderStatusChartData = {
		labels: Object.keys(salesData.orderStatusDistribution),
		datasets: [
			{
				label: "Order Status",
				data: Object.values(salesData.orderStatusDistribution),
				backgroundColor: [
					"rgba(255, 99, 132, 0.6)", // pending
					"rgba(54, 162, 235, 0.6)", // processing
					"rgba(255, 206, 86, 0.6)", // shipped
					"rgba(75, 192, 192, 0.6)", // delivered
					"rgba(153, 102, 255, 0.6)", // cancelled
					"rgba(201, 203, 207, 0.6)", // unknown
				],
				borderColor: [
					"rgba(255, 99, 132, 1)",
					"rgba(54, 162, 235, 1)",
					"rgba(255, 206, 86, 1)",
					"rgba(75, 192, 192, 1)",
					"rgba(153, 102, 255, 1)",
					"rgba(201, 203, 207, 1)",
				],
				borderWidth: 1,
			},
		],
	};

	return (
		<div className="admin-dashboard">
			<Toaster />
			<div className="admin-header">
				<h1>Admin Dashboard</h1>
				<div className="admin-actions">
					<Link to="/create-product" className="create-product-btn">
						Create New Product
					</Link>
				</div>
			</div>

			<div className="admin-sections">
				{/* Analytics Section */}
				<section className="analytics-section">
					<h2>Sales Analytics</h2>
					<div className="charts-container">
						<div className="chart-card">
							<h3>Monthly Sales</h3>
							<Bar
								data={monthlySalesChartData}
								options={{
									responsive: true,
									plugins: {
										legend: { position: "top" },
										title: { display: true, text: "Total Sales Per Month" },
									},
								}}
							/>
						</div>
						<div className="chart-card">
							<h3>Yearly Sales</h3>
							<Bar
								data={yearlySalesChartData}
								options={{
									responsive: true,
									plugins: {
										legend: { position: "top" },
										title: { display: true, text: "Total Sales Per Year" },
									},
								}}
							/>
						</div>
						<div className="chart-card">
							<h3>Order Status Distribution</h3>
							<Pie
								data={orderStatusChartData}
								options={{
									responsive: true,
									plugins: {
										legend: { position: "top" },
										title: {
											display: true,
											text: "Distribution of Order Statuses",
										},
									},
								}}
							/>
						</div>
					</div>
				</section>

				{/* Products Section */}
				<section className="product-management">
					<h2>Product Management</h2>
					<div className="product-grid">
						{product?.map((item) => (
							<div key={item.id} className="product-card">
								<img
									src={`http://localhost:5000/${item.details.color[0].image}`}
									alt={item.name}
									className="product-image"
								/>
								<div className="product-info">
									<h3>{item.name}</h3>
									<p>{item.description}</p>
									<p>Rs {item.original_price}</p>
								</div>
								<div className="product-actions">
									<button className="update-btn">
										<Link to="/update-product" state={{ productData: item }}>
											Update
										</Link>
									</button>
									<button
										className="delete-btn"
										onClick={() => handleDeleteItem(item._id)}>
										Delete
									</button>
								</div>
							</div>
						))}
					</div>
				</section>

				{/* Orders Section */}
				<section className="order-management">
					<h2>Order Management</h2>
					<div className="order-list">
						{orders.length > 0 ? (
							<table className="orders-table">
								<thead>
									<tr>
										<th>Order ID</th>
										<th>Customer</th>
										<th>Products</th>
										<th>Total</th>
										<th>Status</th>
										<th>Actions</th>
									</tr>
								</thead>
								<tbody>
									{orders.map((order) => (
										<tr key={order._id}>
											<td>{order._id.slice(-6)}</td>
											<td>{order.name}</td>
											<td>{order.productName}</td>
											<td>Rs {order.actualPrice}</td>
											<td>
												<span className={`status-badge ${order.orderStatus}`}>
													{order.orderStatus}
												</span>
											</td>
											<td className="status-actions">
												<button
													className={`status-btn ${
														order.orderStatus === "pending" ? "active" : ""
													}`}
													onClick={() =>
														updateOrderStatus(order._id, "pending")
													}>
													Pending
												</button>
												<button
													className={`status-btn ${
														order.orderStatus === "processing" ? "active" : ""
													}`}
													onClick={() =>
														updateOrderStatus(order._id, "processing")
													}>
													Processing
												</button>
												<button
													className={`status-btn ${
														order.orderStatus === "delivered" ? "active" : ""
													}`}
													onClick={() =>
														updateOrderStatus(order._id, "delivered")
													}>
													Complete
												</button>
												<button
													className={`status-btn ${
														order.orderStatus === "cancelled" ? "active" : ""
													}`}
													onClick={() =>
														updateOrderStatus(order._id, "cancelled")
													}>
													Cancel
												</button>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						) : (
							<p>No orders found</p>
						)}
					</div>
				</section>
			</div>
		</div>
	);
}
