import React, { useState, useEffect } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import "./order.css";

// Register ChartJS components
ChartJS.register(ArcElement, Tooltip, Legend);

export default function UserOrder() {
	const [userId, setUserId] = useState("");
	const [orders, setOrders] = useState([]);
	const [monthlySales, setMonthlySales] = useState({});
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [activeStatus, setActiveStatus] = useState("all");

	useEffect(() => {
		const fetchData = async () => {
			const token = localStorage.getItem("authToken");
			if (!token) {
				setError("No authentication token found");
				setLoading(false);
				return;
			}

			try {
				const decoded = jwtDecode(token);
				setUserId(decoded.id);
				await fetchUserOrders(decoded.id);
			} catch (err) {
				console.error("Invalid token", err);
				setError("Invalid authentication token");
			} finally {
				setLoading(false);
			}
		};

		fetchData();
	}, []);

	const fetchUserOrders = async (id) => {
		setLoading(true);
		setError(null);
		try {
			const res = await axios.get(`http://localhost:5000/api/user/${id}`, {
				headers: {
					Authorization: `Bearer ${localStorage.getItem("authToken")}`,
				},
			});

			if (res.data && Array.isArray(res.data)) {
				setOrders(res.data);
				calculateMonthlySales(res.data);
			} else {
				setError("Invalid data format received from server.");
			}
		} catch (err) {
			console.error("Failed to fetch user orders:", err.message);
			setError(err.response?.data?.message || "Failed to fetch orders.");
		} finally {
			setLoading(false);
		}
	};

	const cancelOrder = async (orderId) => {
		try {
			await axios.put(
				`http://localhost:5000/api/orders/${orderId}/cancel`,
				{},
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem("authToken")}`,
					},
				}
			);
			toast.success("Order cancelled successfully!");
			const updatedOrders = orders.map((order) =>
				order._id === orderId ? { ...order, orderStatus: "cancelled" } : order
			);
			setOrders(updatedOrders);
			calculateMonthlySales(updatedOrders);
		} catch (err) {
			console.error("Failed to cancel order:", err);
			toast.error(err.response?.data?.message || "Failed to cancel order.");
		}
	};

	// Filter orders based on active status
	const filteredOrders =
		activeStatus === "all"
			? orders
			: orders.filter(
					(order) =>
						order.orderStatus?.toLowerCase() === activeStatus.toLowerCase()
			  );

	// Get total orders and amounts
	const totalOrders = orders.length;
	const totalSales = orders.reduce((sum, order) => {
		return order.orderStatus?.toLowerCase() === "cancelled"
			? sum
			: sum + Number(order.sellingPrice || 0);
	}, 0);

	// Count orders by status
	const statusCount = {
		all: orders.length,
		pending: 0,
		shipped: 0,
		delivered: 0,
		cancelled: 0,
	};

	orders.forEach((order) => {
		const status = order.orderStatus?.toLowerCase() || "pending";
		statusCount[status] = (statusCount[status] || 0) + 1;
	});

	// Group sales by month
	const calculateMonthlySales = (ordersToProcess) => {
		const monthly = {};
		ordersToProcess.forEach((order) => {
			if (!order.createdAt) return;

			const date = new Date(order.createdAt);
			const month = date.toLocaleString("en-US", {
				month: "long",
				year: "numeric",
			});

			// Cancelled orders contribute 0 to sales for the chart/breakdown
			const amount =
				order.orderStatus?.toLowerCase() === "cancelled"
					? 0
					: Number(order.sellingPrice || 0);

			monthly[month] = (monthly[month] || 0) + amount;
		});
		setMonthlySales(monthly);
	};

	// Prepare data for pie chart
	const pieChartData = Object.entries(monthlySales)
		.map(([name, value]) => ({ name, value }))
		.filter((entry) => entry.value > 0);

	const COLORS = [
		"#4CAF50",
		"#2196F3",
		"#FFC107",
		"#FF5722",
		"#9C27B0",
		"#00BCD4",
	];

	if (loading) {
		return (
			<div className="loading-container">
				<div className="spinner"></div>
				<p>Loading orders...</p>
			</div>
		);
	}

	if (error) {
		return (
			<div className="error-container">
				<div className="error-message">
					<h3>Error:</h3>
					<p>{error}</p>
				</div>
			</div>
		);
	}

	return (
		<div className="order-dashboard-container">
			<ToastContainer
				position="top-right"
				autoClose={3000}
				hideProgressBar={false}
				newestOnTop={false}
				closeOnClick
				rtl={false}
				pauseOnFocusLoss
				draggable
				pauseOnHover
			/>

			<h1>Order Dashboard</h1>

			{/* Status Navigation */}
			<div className="status-nav">
				{Object.entries(statusCount).map(([status, count]) => (
					<button
						key={status}
						onClick={() => setActiveStatus(status)}
						className={`status-btn ${activeStatus === status ? "active" : ""}`}>
						{status.charAt(0).toUpperCase() + status.slice(1)} ({count})
					</button>
				))}
			</div>

			{/* Summary Cards */}
			<div className="summary-grid">
				<div className="summary-card">
					<h3>Total Orders</h3>
					<p>{totalOrders}</p>
				</div>
				<div className="summary-card">
					<h3>Pending</h3>
					<p style={{ color: "#d97706" }}>{statusCount.pending}</p>
				</div>
				<div className="summary-card">
					<h3>Shipped</h3>
					<p style={{ color: "#2563eb" }}>{statusCount.shipped}</p>
				</div>
				<div className="summary-card">
					<h3>Total Spent</h3>
					<p style={{ color: "#7c3aed" }}>Rs {totalSales.toFixed(2)}</p>
				</div>
			</div>

			{/* Charts Section */}
			<div className="charts-grid">
				{/* Monthly Sales Pie Chart */}
				<div className="chart-card">
					<h2>Monthly Sales Distribution</h2>
					<div className="chart-container">
						{pieChartData.length > 0 ? (
							<Pie
								data={{
									labels: pieChartData.map((item) => item.name),
									datasets: [
										{
											data: pieChartData.map((item) => item.value),
											backgroundColor: COLORS,
											borderWidth: 1,
										},
									],
								}}
								options={{
									responsive: true,
									maintainAspectRatio: false,
									plugins: {
										legend: {
											position: "right",
										},
										tooltip: {
											callbacks: {
												label: function (context) {
													const label = context.label || "";
													const value = context.raw || 0;
													const total = context.dataset.data.reduce(
														(a, b) => a + b,
														0
													);
													const percentage = Math.round((value / total) * 100);
													return `${label}: Rs ${value.toFixed(
														2
													)} (${percentage}%)`;
												},
											},
										},
									},
								}}
							/>
						) : (
							<div className="no-chart-data">No sales data for charts.</div>
						)}
					</div>
				</div>

				{/* Monthly Sales List */}
				<div className="chart-card">
					<h2>Monthly Sales Breakdown</h2>
					<div className="sales-list">
						{Object.entries(monthlySales).length === 0 ? (
							<p className="no-data-message">
								No monthly sales data available.
							</p>
						) : (
							Object.entries(monthlySales).map(([month, total]) => (
								<div key={month} className="sales-item">
									<span>{month}</span>
									<span>Rs {total.toFixed(2)}</span>
								</div>
							))
						)}
					</div>
				</div>
			</div>

			{/* Order Cards */}
			<h2 className="orders-title">Your Orders</h2>
			{filteredOrders.length === 0 ? (
				<div className="no-orders">
					<p>No {activeStatus === "all" ? "" : activeStatus} orders found.</p>
				</div>
			) : (
				<div className="orders-grid">
					{filteredOrders.map((order) => (
						<div key={order._id} className="order-card">
							<div className="order-content">
								<div className="order-header">
									<span
										className={`status-badge ${
											order.orderStatus
												? `status-${order.orderStatus.toLowerCase()}`
												: "status-pending"
										}`}>
										{order.orderStatus || "Pending"}
									</span>
									<span className="order-id">
										Order ID: #{order._id.slice(-6)}
									</span>
								</div>

								<h3 className="order-title">{order.productName}</h3>

								<div className="customer-info">
									<div className="customer-avatar">
										<span>{order.name?.charAt(0).toUpperCase()}</span>
									</div>
									<div className="customer-text">
										<p>Customer</p>
										<p>{order.name}</p>
									</div>
								</div>

								<div className="order-details">
									<div className="order-detail">
										<p>Price</p>
										<p>Rs {order.sellingPrice?.toFixed(2)}</p>
									</div>
									<div className="order-detail">
										<p>Order Date</p>
										<p>
											{order.createdAt
												? new Date(order.createdAt).toLocaleDateString(
														"en-US",
														{
															year: "numeric",
															month: "short",
															day: "numeric",
														}
												  )
												: "-"}
										</p>
									</div>
								</div>

								{order.orderStatus?.toLowerCase() === "pending" && (
									<button
										onClick={() => cancelOrder(order._id)}
										className="cancel-btn">
										Cancel Order
									</button>
								)}
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
