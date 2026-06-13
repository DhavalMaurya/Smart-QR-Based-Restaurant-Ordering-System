import { toast } from "react-toastify";
import { apiConnecter } from "../axios";

const apiUrl = import.meta.env.VITE_API_URL;

export const addCategory = async (data) => {
    try {
        const response = await apiConnecter("POST", `${apiUrl}/restaurants/category`, data);
        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Add category error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong while adding category");
        return errorData || { success: false, message: "Network error" };
    }
};

export const getAllCategory = async () => {
    try {
        const response = await apiConnecter("GET", `${apiUrl}/restaurants/category`);
        return response.data;
    } catch (error) {
        console.error("Fetch categories error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong while fetching categories");
        return errorData || { success: false, message: "Network error", data: [] };
    }
};
