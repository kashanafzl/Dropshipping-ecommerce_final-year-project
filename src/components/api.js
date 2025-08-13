import axios from "axios";

const API_URL = "http://localhost:5000/api/products";
const API_URL2 = "http://localhost:5000/api/products";

// Create a new product with file upload
export const createProduct = async (formData) => {
	const response = await axios.post(API_URL, formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
	return response.data;
};

// Update a product with file upload
export const updateProduct = async (id, formData) => {
	const response = await axios.put(`${API_URL2}/${id}`, formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
	return response.data;
};
