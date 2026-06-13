import { toast } from "react-toastify";
import { apiConnecter } from "../axios";

const apiUrl = import.meta.env.VITE_API_URL;

export const createRestaurant = async (data) => {
    try {
        const response = await apiConnecter("POST", `${apiUrl}/restaurants`, data);
        toast.success(response.data.message);
        localStorage.setItem("token", response.data.data.token);
        return response.data;
    } catch (error) {
        console.error("Create restaurant error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong while creating restaurant");
        return errorData || { success: false, message: "Network error" };
    }
};

export const getMyRestaurant = async () => {
    try {
        const response = await apiConnecter("GET", `${apiUrl}/restaurants/me`);
        return response.data;
    } catch (error) {
        console.error("Get restaurant error:", error);
        return { success: false, data: null };
    }
};

export const updateMyRestaurant = async (data) => {
    try {
        const response = await apiConnecter("PUT", `${apiUrl}/restaurants/me`, data);
        toast.success("Restaurant details updated!");
        return response.data;
    } catch (error) {
        console.error("Update restaurant error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Failed to update restaurant details");
        return { success: false };
    }
};

export const updateBranding = async (formData) => {
    try {
        const response = await apiConnecter("POST", `${apiUrl}/restaurants/me/branding`, formData, {
            "Content-Type": "multipart/form-data"
        });
        toast.success("Menu branding updated!");
        return response.data;
    } catch (error) {
        console.error("Update branding error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Failed to update branding");
        return { success: false };
    }
};
