import { toast } from "react-toastify";
import { apiConnecter } from "../axios";

const apiUrl = import.meta.env.VITE_API_URL;

export const createTable = async (restaurantId, tableNumber) => {
    try {
        const response = await apiConnecter("POST", `${apiUrl}/restaurants/${restaurantId}/table/${tableNumber}`);
        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Create table error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong while creating table");
        return errorData || { success: false, message: "Network error" };
    }
};

export const createTakeaway = async (restaurantId) => {
    try {
        const response = await apiConnecter("POST", `${apiUrl}/restaurants/${restaurantId}/takeaway`);
        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Create takeaway error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong while creating takeaway");
        return errorData || { success: false, message: "Network error" };
    }
};

export const deleteTable = async (restaurantTableId) => {
    try {
        const response = await apiConnecter("DELETE", `${apiUrl}/restaurants/table/${restaurantTableId}`);
        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Delete table error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong while deleting table");
        return errorData || { success: false, message: "Network error" };
    }
};

export const deleteTakeaway = async (qrId) => {
    try {
        const response = await apiConnecter("DELETE", `${apiUrl}/restaurants/takeaway/${qrId}`);
        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Delete takeaway error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong while deleting takeaway");
        return errorData || { success: false, message: "Network error" };
    }
};

export const getAllTables = async () => {
    try {
        const response = await apiConnecter("GET", `${apiUrl}/restaurants/tables`);
        return response.data;
    } catch (error) {
        console.error("Fetch all tables error:", error);
        return { success: false, message: "Network error", data: [] };
    }
};

export const getTakeaway = async () => {
    try {
        const response = await apiConnecter("GET", `${apiUrl}/restaurants/takeaway`);
        return response.data;
    } catch (error) {
        // Not throwing an intrusive toast error here since the restaurant might legitimately not have generated a takeaway QR yet.
        console.error("Fetch takeaway error:", error);
        return { success: false, message: "Network error", data: null };
    }
};
