const data = [
	{
		id: 1,
		type: "shirt",
		name: "Puma Tracksuit",
		original_price: 250000.0,
		discount: "30%",
		customer_reviews: 5,
		description:
			"Loram ipsum bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio that boasts a clear midrange and extended highs for a sound.",
		details: {
			size: ["Small", "Medium", "Large", "Extra Large"],
			color: [
				{
					name: "Black",
					image:
						"https://i.pinimg.com/474x/4e/50/86/4e50863ed48809184cf574504424d5ee.jpg",
				},
				{
					name: "Grey",
					image:
						"https://i.pinimg.com/474x/9c/5b/57/9c5b57e85040cc03d1cd5ac95245d258.jpg",
				},
				{
					name: "Navy Blue",
					image:
						"https://i.pinimg.com/474x/4e/50/86/4e50863ed48809184cf574504424d5ee.jpg",
				},
			],
			sku: "PUMA-TRACK-001",
			category: "Shirt",
			tags: [
				"Sportswear",
				"Puma",
				"Tracksuit",
				"Athletic Apparel",
				"Comfort",
				"Premium Quality",
			],
		},
	},
	{
		id: 2,
		name: "Nike Running Shoes",
		original_price: 15000.0,
		discount: "30%",
		customer_reviews: 4,
		description:
			"Lightweight, durable, and designed for speed, the Nike Running Shoes offer ultimate comfort during your workout.",
		details: {
			size: ["6", "7", "8", "9", "10"],
			color: [
				{
					name: "Red",
					image:
						"https://i.pinimg.com/474x/4e/50/86/4e50863ed48809184cf574504424d5ee.jpg",
				},
				{
					name: "Blue",
					image: "url_to_blue_nike_shoes_image.jpg",
				},
				{
					name: "Black",
					image: "url_to_black_nike_shoes_image.jpg",
				},
			],
			sku: "NIKE-RUN-001",
			category: "Sneakers",
			tags: ["Sportswear", "Nike", "Running Shoes", "Comfort", "Durability"],
		},
	},
	{
		id: 3,
		name: "Adidas Hoodie",
		original_price: 8000.0,
		discount: "30%",
		customer_reviews: 4,
		description:
			"This Adidas hoodie provides warmth and style for any casual occasion, made with premium materials for comfort.",
		details: {
			size: ["Small", "Medium", "Large"],
			color: [
				{
					name: "Grey",
					image:
						"https://i.pinimg.com/474x/b9/b0/68/b9b06884db56abf8cb54a77e7a455cf4.jpg",
				},
				{
					name: "Black",
					image:
						"https://i.pinimg.com/474x/9c/5b/57/9c5b57e85040cc03d1cd5ac95245d258.jpg",
				},
				{
					name: "White",
					image:
						"https://i.pinimg.com/474x/b9/b0/68/b9b06884db56abf8cb54a77e7a455cf4.jpg",
				},
			],
			sku: "ADIDAS-HOOD-001",
			category: "Hoodies",
			tags: ["Sportswear", "Adidas", "Hoodie", "Comfort", "Casual Wear"],
		},
	},
	{
		id: 4,
		name: "Reebok Sweatpants",
		original_price: 4500.0,
		discount: "30%",
		customer_reviews: 4,
		description:
			"Reebok sweatpants designed for comfort and performance, perfect for working out or lounging.",
		details: {
			size: ["Small", "Medium", "Large", "Extra Large"],
			color: [
				{
					name: "Black",
					image:
						"https://i.pinimg.com/474x/9c/5b/57/9c5b57e85040cc03d1cd5ac95245d258.jpg",
				},
				{
					name: "Charcoal",
					image: "url_to_charcoal_reebok_sweatpants_image.jpg",
				},
			],
			sku: "REEBOK-SWEAT-001",
			category: "Shirt",
			tags: ["Sportswear", "Reebok", "Sweatpants", "Comfort", "Performance"],
		},
	},
	{
		id: 5,
		name: "Under Armour T-shirt",
		original_price: 2500.0,
		discount: "30%",
		customer_reviews: 5,
		description:
			"This lightweight T-shirt from Under Armour is built for performance and comfort during any workout.",
		details: {
			size: ["Small", "Medium", "Large"],
			color: [
				{
					name: "White",
					image:
						"https://i.pinimg.com/474x/9c/5b/57/9c5b57e85040cc03d1cd5ac95245d258.jpg",
				},
				{
					name: "Black",
					image: "url_to_black_under_armour_tshirt_image.jpg",
				},
				{
					name: "Red",
					image:
						"https://i.pinimg.com/474x/37/a2/05/37a205d69b81e06d6b2d5ec22649746b.jpg",
				},
			],
			sku: "UA-TSHIRT-001",
			category: "T-shirts",
			tags: ["Sportswear", "Under Armour", "T-shirt", "Lightweight", "Comfort"],
		},
	},
	{
		id: 6,
		name: "Fila Sneakers",
		original_price: 1200000,
		discount: "30%",
		customer_reviews: 4,
		description:
			"Comfortable and stylish sneakers by Fila, ideal for casual wear and light sports activities.",
		details: {
			size: ["6", "7", "8", "9", "10"],
			color: [
				{
					name: "White",
					image:
						"https://i.pinimg.com/474x/37/a2/05/37a205d69b81e06d6b2d5ec22649746b.jpg",
				},
				{
					name: "Black",
					image: "url_to_black_fila_sneakers_image.jpg",
				},
			],
			sku: "FILA-SNEAKER-001",
			category: "Footwear",
			tags: ["Sportswear", "Fila", "Sneakers", "Casual Wear", "Comfort"],
		},
	},
	{
		id: 7,
		name: "Champion Sweatshirt",
		original_price: 300000,
		discount: "30%",
		customer_reviews: 5,
		description:
			"This Champion sweatshirt offers a cozy feel with its soft fabric, great for both workouts and everyday wear.",
		details: {
			size: ["Small", "Medium", "Large"],
			color: [
				{
					name: "Navy Blue",
					image:
						"https://i.pinimg.com/474x/19/19/15/191915c8aab1dcf71bb41312c1ba9c53.jpg",
				},
				{
					name: "Grey",
					image:
						"https://i.pinimg.com/474x/37/a2/05/37a205d69b81e06d6b2d5ec22649746b.jpg",
				},
			],
			sku: "CHAMP-SW-001",
			category: "Sweatshirts",
			tags: ["Sportswear", "Champion", "Sweatshirt", "Casual Wear", "Comfort"],
		},
	},
	{
		id: 8,
		name: "Converse Chuck Taylor",
		original_price: 1000000,
		discount: "30%",
		customer_reviews: 5,
		description:
			"Iconic Converse Chuck Taylor sneakers with a timeless design, built for comfort and durability.",
		details: {
			size: ["6", "7", "8", "9", "10"],
			color: [
				{
					name: "Black",
					image:
						"https://i.pinimg.com/474x/41/32/69/41326937aaf9cd922c4bd0b6aff52eca.jpg",
				},
				{
					name: "White",
					image:
						"https://i.pinimg.com/474x/fc/97/e8/fc97e8dd6721ff61dc51d20bc8114aac.jpg",
				},
			],
			sku: "CONV-CHUCK-001",
			category: "Footwear",
			tags: ["Footwear", "Converse", "Chuck Taylor", "Casual Wear", "Comfort"],
		},
	},
	{
		id: 9,
		name: "New Balance Running Shoes",
		original_price: 1400000,
		discount: "30%",
		customer_reviews: 4,
		description:
			"Running shoes from New Balance with enhanced cushioning and support, perfect for long-distance running.",
		details: {
			size: ["7", "8", "9", "10", "11"],
			color: [
				{
					name: "Grey",
					image:
						"https://i.pinimg.com/474x/07/4d/9b/074d9bdc20b16d62fe2757a11edb60e2.jpg",
				},
				{
					name: "Black",
					image: "url_to_black_new_balance_shoes_image.jpg",
				},
			],
			sku: "NB-RUN-001",
			category: "Footwear",
			tags: [
				"Sportswear",
				"New Balance",
				"Running Shoes",
				"Comfort",
				"Durability",
			],
		},
	},
	{
		id: 10,
		name: "Under Armour Shorts",
		original_price: 200000,
		discount: "30%",
		customer_reviews: 5,
		description:
			"Under Armour shorts for ultimate breathability and comfort during workouts or outdoor activities.",
		details: {
			size: ["Small", "Medium", "Large"],
			color: [
				{
					name: "Black",
					image:
						"https://i.pinimg.com/474x/e0/a5/b3/e0a5b353b3f7adcba85393a731a5bd61.jpg",
				},
				{
					name: "Grey",
					image: "url_to_grey_under_armour_shorts_image.jpg",
				},
			],
			sku: "UA-SHORT-001",
			category: "Bottoms",
			tags: ["Sportswear", "Under Armour", "Shorts", "Comfort", "Breathable"],
		},
	},
];

export default data;
