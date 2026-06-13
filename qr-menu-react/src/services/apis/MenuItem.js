import { toast } from "react-toastify";
import { apiConnecter } from "../axios";

const apiUrl = import.meta.env.VITE_API_URL;

export const addMenuItem = async (data, imageFile) => {
    try {
        const formData = new FormData();
        formData.append("item", new Blob([JSON.stringify(data)], { type: "application/json" }));
        formData.append("image", imageFile);

        const response = await apiConnecter("POST", `${apiUrl}/restaurants/menu-item`, formData, {
            'Content-Type': 'multipart/form-data',
            'Authorization': 'Bearer ' + (localStorage.getItem("token") || "")
        });

        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Add menu item error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong while adding menu item");
        return errorData || { success: false, message: "Network error" };
    }
};

export const getAllMenuItem = async () => {
    try {
        const response = await apiConnecter("GET", `${apiUrl}/restaurants/menu-item`);
        return response.data;
    } catch (error) {
        console.error("Fetch menu items error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong while fetching menu items");
        return errorData || { success: false, message: "Network error", data: [] };
    }
};

export const editMenuItem = async (data, imageFile) => {
    try {
        const formData = new FormData();
        formData.append("item", new Blob([JSON.stringify(data)], { type: "application/json" }));
        if (imageFile) {
            formData.append("image", imageFile);
        }

        const response = await apiConnecter("PUT", `${apiUrl}/restaurants/menu-item`, formData, {
            'Content-Type': 'multipart/form-data',
            'Authorization': 'Bearer ' + (localStorage.getItem("token") || "")
        });

        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Edit menu item error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong while editing menu item");
        return errorData || { success: false, message: "Network error" };
    }
};

export const deleteMenuItem = async (menuItemId) => {
    try {
        const response = await apiConnecter("DELETE", `${apiUrl}/restaurants/menu-item/${menuItemId}`);
        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Delete menu item error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong while deleting menu item");
        return errorData || { success: false, message: "Network error" };
    }
};

export const toggleMenuItemAvailability = async (menuItemId) => {
    try {
        const response = await apiConnecter("PATCH", `${apiUrl}/restaurants/menu-item/toggle-availability/${menuItemId}`);
        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Toggle availability error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong changing item availability");
        return errorData || { success: false, message: "Network error" };
    }
};
