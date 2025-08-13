import React from "react";
import Navbar from "../Navbar/Navbar";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react/dist/iconify.js";
import Footer from "../Footer/Footer";
import "./cart.css";
export default function Cart({ cart, likedItems, deleteFromCart }) {
	const total = cart
		? cart
				?.filter((item) => item.original_price && item.quantity) // Ensure price & quantity exist
				?.reduce(
					(total, item) =>
						total + Number(item.original_price) * Number(item.quantity),
					0
				)
		: 0;

	return (
		<div>
			<Navbar
				cart={cart}
				likedItems={likedItems}
				deleteFromCart={deleteFromCart}
			/>
			<div className="shop-image-main">
				<div className="shop-top-content ">
					<h2>Cart</h2>
					<div className="shop-h4-p">
						<h4>
							<Link to={"/"}>Home</Link>
						</h4>
						<Icon icon="material-symbols:arrow-forward-ios-rounded" />
						<h4>Cart</h4>
					</div>
				</div>
				<div className="shop-image-div"></div>
			</div>
			{cart?.length > 0 && (
				<div className="cart-main">
					<div className="header-main">
						{/* top */}
						<div className="headertop">
							<p className="empty"></p>
							<p>Product</p>
							<p className="price">Price</p>
							<p className="quantity">Quantity</p>
							<p>Total</p>
						</div>

						{/* bottom */}
						{cart.map((item, index) => (
							<div className="headerbttom" key={index}>
								<img src={item.details.color[0].image} alt="" />
								<p>{item.name}</p>
								<p className="price">Rs. {item.original_price}</p>
								<p className="quantity">
									<span>{item.quantity}</span>
								</p>
								<p>{item.quantity * item.original_price}</p>
								<button onClick={() => deleteFromCart(item.id)}>
									<Icon icon="ic:baseline-delete" width="24" height="24" />
								</button>
							</div>
						))}
					</div>
					<div className="pricelast">
						<h2>Cart Totals</h2>
						<div
							className="
                    ">
							<div className="subtotal">
								<h2>Subtotal</h2>
								<p>Rs. {total}</p>
							</div>
							<div className="total">
								<h2>Total</h2>
								<p>Rs. {total}</p>
							</div>
						</div>
						<button className="fdsafsdf">
							<Link to={"/checkout"}>Check Out</Link>
						</button>
					</div>
				</div>
			)}

			{cart?.length <= 0 && <div className="notitem">no Item in carts</div>}
			<Footer />
		</div>
	);
}
